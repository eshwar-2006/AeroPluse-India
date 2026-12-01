import React, { useState } from 'react';
import {
  ArrowLeft,
  Plane,
  Palmtree,
  Building,
  Trash2,
  ExternalLink,
  Bookmark,
  CheckCircle,
} from 'lucide-react';
import { SAVED_TRIPS_SAMPLE } from '../data/mockData';
import { SavedTripItem } from '../types';

interface SavedTripsPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const SavedTripsPage: React.FC<SavedTripsPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [items, setItems] = useState<SavedTripItem[]>(SAVED_TRIPS_SAMPLE);
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'flight' | 'package' | 'hotel'>('All');

  const filteredItems = items.filter((item) => {
    return selectedFilter === 'All' || item.type === selectedFilter;
  });

  const estimatedTotal = items.reduce((acc, curr) => acc + curr.priceInr, 0);

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <button
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </button>
        <span className="text-[11px] text-slate-400">
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Saved Trips & Bookmarked Itineraries</span>
        </span>
      </div>

      {/* Header Banner & Estimated Total */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Your Saved Trips & Itineraries
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              Personal Bookmarks • {items.length} Items Saved
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track price changes on your bookmarked flights, holiday getaways, and transit hotels.
          </p>
        </div>

        {/* Estimated Total Card */}
        <div className="bg-slate-50 rounded-xl px-5 py-3 border border-slate-200 shrink-0 text-right">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Estimated Total
          </span>
          <span className="text-2xl font-extrabold text-blue-600 font-mono">
            ₹ {estimatedTotal.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(['All', 'flight', 'package', 'hotel'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedFilter(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedFilter === cat
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat === 'All'
              ? 'All Items'
              : cat === 'flight'
              ? 'Flights'
              : cat === 'package'
              ? 'Packages'
              : 'Hotels'}
          </button>
        ))}
      </div>

      {/* Saved Items List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200/80">
            <Bookmark className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No saved items found</h3>
            <p className="text-xs text-slate-400 mt-1">
              Bookmark flights or holiday packages to track price drops here.
            </p>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isFlight = item.type === 'flight';
            const isPackage = item.type === 'package';
            const isHotel = item.type === 'hotel';

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  {/* Type Icon */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isFlight
                        ? 'bg-blue-50 text-blue-600'
                        : isPackage
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-purple-50 text-purple-600'
                    }`}
                  >
                    {isFlight && <Plane className="w-5 h-5 -rotate-45" />}
                    {isPackage && <Palmtree className="w-5 h-5" />}
                    {isHotel && <Building className="w-5 h-5" />}
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-sm truncate">
                        {item.title}
                      </h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 font-mono">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate">
                      {item.subtitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 pt-0.5">
                      <span>{item.details}</span>
                      <span className="px-1.5 py-0.2 rounded bg-blue-50 text-blue-600 font-medium">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Verified Fare
                    </span>
                    <span className="text-lg font-bold text-slate-900 font-mono">
                      ₹ {item.priceInr.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => alert(`Redirecting to official booking gateway for: ${item.title}`)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
                    >
                      <span>Book</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
