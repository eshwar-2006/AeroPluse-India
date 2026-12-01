import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Store,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
  Star,
  Search,
  Filter,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { TEMPLES } from '../data/mockData';
import { api } from '../services/api';
import { TempleStore } from '../types';

interface TempleEssentialsPageProps {
  initialTempleId?: string;
  onBack?: () => void;
}

export const TempleEssentialsPage: React.FC<TempleEssentialsPageProps> = ({
  initialTempleId = '',
  onBack,
}) => {
  const [selectedTempleId, setSelectedTempleId] = useState<string>(initialTempleId);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [stores, setStores] = useState<TempleStore[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStores() {
      setLoading(true);
      try {
        const res = await api.getTempleStores(selectedTempleId || undefined);
        setStores(res.data);
      } catch (err) {
        console.error('Error fetching temple stores:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchStores();
  }, [selectedTempleId]);

  const categories = [
    'all',
    'Pooja Materials',
    'Fresh Flowers',
    'Prasadam & Sweets',
    'Traditional Attire',
    'Spiritual Accessories',
  ];

  const filteredStores = stores.filter((s) => {
    if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back Button and Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors w-fit cursor-pointer group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>&larr; Back to Temple Explorer</span>
        </button>

        <span className="text-[11px] text-slate-400">
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Temple Essentials & Verified Local Shops</span>
        </span>
      </div>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
          <ShoppingBag className="w-4 h-4" />
          <span>Pilgrimage Samagri & Essentials</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Temple Essentials & Verified Local Shops
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Find authentic pooja materials, bilva leaves, fresh lotus flowers, prasadam, and traditional dhotis
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          {/* Temple Filter */}
          <div className="w-full md:w-80">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Filter by Pilgrimage Temple
            </label>
            <select
              value={selectedTempleId}
              onChange={(e) => setSelectedTempleId(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#1677D2]"
            >
              <option value="">All Temples (Yadadri, Tirupati, Srisailam, etc.)</option>
              {TEMPLES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#071A33] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat === 'all' ? 'All Essentials' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stores Grid */}
      {loading ? (
        <div className="py-12 text-center text-xs text-slate-500">
          Loading verified temple stores...
        </div>
      ) : filteredStores.length === 0 ? (
        <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-2">
          <Store className="w-8 h-8 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">No stores found</h3>
          <p className="text-xs text-slate-500">
            Try resetting your category filter or selecting another temple shrine.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => (
            <div
              key={store.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-amber-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider bg-amber-50 px-2 py-0.5 rounded">
                    {store.category}
                  </span>
                  {store.verifiedBadge && (
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      Verified
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-2.5">
                  {store.storeName}
                </h3>
                <div className="text-xs text-slate-500 font-medium mt-0.5">
                  Around: <strong className="text-slate-700">{store.templeName}</strong>
                </div>

                {/* Address & Hours */}
                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{store.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{store.operatingHours}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-mono font-medium text-slate-800">{store.phone}</span>
                  </div>
                </div>

                {/* Specialty items */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Verified Offerings & Kits
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {store.specialtyItems.map((item, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-slate-50 border border-slate-200 text-slate-700 text-[11px] rounded font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Rating and Action */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-amber-600 font-bold font-mono">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{store.rating} / 5.0</span>
                </div>

                <a
                  href={`tel:${store.phone}`}
                  className="px-3 py-1.5 bg-[#071A33] hover:bg-[#1677D2] text-white font-semibold rounded-lg text-xs transition-colors"
                >
                  Call Store
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
