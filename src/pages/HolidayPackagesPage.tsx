import React, { useState } from 'react';
import {
  ArrowLeft,
  Star,
  Clock,
  Check,
  Plane,
  Scale,
  Sparkles,
  X,
  Palmtree,
  Calendar,
} from 'lucide-react';
import { HOLIDAY_PACKAGES_MOCK } from '../data/mockData';
import { HolidayPackage } from '../types';

interface HolidayPackagesPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
  onSelectFlightForPackage?: (origin: string, dest: string) => void;
}

export const HolidayPackagesPage: React.FC<HolidayPackagesPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [comparedPackages, setComparedPackages] = useState<HolidayPackage[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [bookedPackage, setBookedPackage] = useState<string | null>(null);

  const categories = [
    'All',
    'Beach Holidays',
    'Family Trips',
    'Weekend Getaways',
    'Hill Stations',
    'International Holidays',
    'Budget Holidays',
  ];

  // Visual header images for the curated packages
  const packageImages: Record<string, string> = {
    'pkg-goa-sun-sand': 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    'pkg-kerala-munnar': 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    'pkg-jaipur-rajputana': 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&auto=format&fit=crop&q=80',
    'pkg-kashmir-paradise': 'https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&auto=format&fit=crop&q=80',
    'pkg-dubai-explorer': 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&auto=format&fit=crop&q=80',
    'pkg-varanasi-ayodhya': 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&auto=format&fit=crop&q=80',
  };

  const filteredPackages: HolidayPackage[] =
    selectedCategory === 'All'
      ? HOLIDAY_PACKAGES_MOCK
      : HOLIDAY_PACKAGES_MOCK.filter((p: HolidayPackage) => p.category === selectedCategory);

  const toggleCompare = (pkg: HolidayPackage) => {
    if (comparedPackages.some((p) => p.id === pkg.id)) {
      setComparedPackages(comparedPackages.filter((p) => p.id !== pkg.id));
    } else {
      if (comparedPackages.length >= 3) {
        alert('You can compare up to 3 packages simultaneously.');
        return;
      }
      const updated = [...comparedPackages, pkg];
      setComparedPackages(updated);
      setIsCompareOpen(true);
    }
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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Holiday Packages & Trip Planner</span>
        </span>
      </div>

      {/* Header and Filter Pills */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Holiday Packages & Trip Planner
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                Curated Itineraries
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
              Handcrafted travel experiences with real-time flight estimates, day-by-day itineraries, and customizable budget tiers.
            </p>
          </div>

          {comparedPackages.length > 0 && (
            <button
              onClick={() => setIsCompareOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/20 cursor-pointer self-start md:self-auto shrink-0"
            >
              <Scale className="w-4 h-4" />
              <span>Compare ({comparedPackages.length})</span>
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPackages.map((pkg: HolidayPackage) => {
          const isComparing = comparedPackages.some((p) => p.id === pkg.id);
          const imgUrl = packageImages[pkg.id] || 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800';

          return (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
            >
              {/* Image Banner with Badges */}
              <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                <img
                  src={imgUrl}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none"></div>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-600 text-white shadow-md">
                    {pkg.category}
                  </span>
                </div>

                <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/60 backdrop-blur-md text-white">
                  <Clock className="w-3 h-3 text-sky-400" />
                  <span>{pkg.duration}</span>
                </div>

                {/* Bottom Reviews & Compare Overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>{pkg.rating} ({pkg.reviewCount} reviews)</span>
                  </div>

                  <button
                    onClick={() => toggleCompare(pkg)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      isComparing
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-black/60 backdrop-blur-md text-white hover:bg-black/80'
                    }`}
                  >
                    <Scale className="w-3 h-3" />
                    <span>{isComparing ? 'Comparing' : '+ Compare'}</span>
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-base leading-snug">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {pkg.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Inclusions */}
                  <div className="mt-4 space-y-1.5 text-xs text-slate-700">
                    {pkg.inclusions.slice(0, 2).map((inc: string, i: number) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">
                      Starting price
                    </span>
                    <span className="text-lg font-bold text-slate-900 font-mono">
                      ₹ {pkg.startingPriceInr.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-400 block">
                      + Flight est. ₹ {pkg.estimatedFlightFareInr.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={() => setBookedPackage(pkg.id)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compare Modal */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 border border-slate-200 shadow-2xl relative">
            <button
              onClick={() => setIsCompareOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-slate-900 mb-1">
              Side-by-Side Package Comparison
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Compare durations, inclusions, and airfare indices for your selected getaways.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {comparedPackages.map((pkg: HolidayPackage) => (
                <div
                  key={pkg.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700">
                      {pkg.category}
                    </span>
                    <button
                      onClick={() => toggleCompare(pkg)}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 leading-snug">
                    {pkg.title}
                  </h3>
                  <div className="space-y-1 text-xs text-slate-600">
                    <p><strong>Duration:</strong> {pkg.duration}</p>
                    <p><strong>Rating:</strong> ★ {pkg.rating} ({pkg.reviewCount})</p>
                    <p><strong>Package Base:</strong> ₹ {pkg.startingPriceInr.toLocaleString('en-IN')}</p>
                    <p><strong>Flight Add-on:</strong> ₹ {pkg.estimatedFlightFareInr.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-200 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Inclusions:</span>
                    {pkg.inclusions.map((inc: string, i: number) => (
                      <p key={i} className="text-[11px] text-slate-600 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="line-clamp-1">{inc}</span>
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* View Details / Booking Modal */}
      {bookedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl relative">
            <button
              onClick={() => setBookedPackage(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Palmtree className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Personalized Travel Package Booking
            </h2>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              This package includes official carrier flight coordination and certified on-ground transport. Would you like to check flights or customize with AeroPulse AI?
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={() => {
                  setBookedPackage(null);
                  if (onNavigateTab) onNavigateTab('search-flights');
                }}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer text-center"
              >
                Search Flights for This
              </button>
              <button
                onClick={() => setBookedPackage(null)}
                className="px-4 py-2.5 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
