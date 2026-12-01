import React, { useState } from 'react';
import {
  Compass,
  Search,
  MapPin,
  Calendar,
  Clock,
  Utensils,
  Plane,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { DESTINATIONS } from '../data/mockData';
import { Destination } from '../types';

interface ExploreIndiaPageProps {
  onSearchFlightsToDestination: (airportCode: string) => void;
}

export const ExploreIndiaPage: React.FC<ExploreIndiaPageProps> = ({
  onSearchFlightsToDestination,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);

  const categories = [
    'all',
    'Culture & Food',
    'Heritage',
    'Spiritual',
    'Hill Station',
    'Beaches',
  ];

  const regions = ['all', 'North', 'South', 'West', 'East'];

  const filteredDestinations = DESTINATIONS.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || d.category === selectedCategory;
    const matchesRegion = selectedRegion === 'all' || d.region === selectedRegion;
    return matchesSearch && matchesCategory && matchesRegion;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
          <Compass className="w-4 h-4" />
          <span>India Travel Discovery</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Explore India — Heritage, Shrines & Natural Wonders
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Curated destinations with regional cuisine guides, nearest airports, and flight connectivity
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Hyderabad, Varanasi, Goa, Jaipur, Munnar..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-[#1677D2]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Region:</span>
            {regions.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedRegion === reg
                    ? 'bg-[#071A33] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {reg === 'all' ? 'All India' : reg}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100">
          <span className="text-xs text-slate-500 font-medium shrink-0">Themes:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-sky-50 text-[#1677D2] border border-sky-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat === 'all' ? 'All Themes' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDestinations.map((dest) => (
          <div
            key={dest.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Card Banner Header */}
              <div className="h-40 bg-gradient-to-br from-[#071A33] via-[#0E2F5A] to-slate-900 p-5 flex flex-col justify-between text-white relative">
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-bold text-sky-300 uppercase tracking-wider bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-md">
                    {dest.category} · {dest.region}
                  </span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/30">
                    {dest.nearestAirport.slice(0, 3)}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white">{dest.name}</h3>
                  <p className="text-xs text-slate-300 italic">{dest.tagline}</p>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {dest.description}
                </p>

                {/* Top Attractions */}
                <div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Key Attractions
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dest.topAttractions.slice(0, 3).map((att, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[11px] rounded font-medium"
                      >
                        {att}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Regional Food Specialties */}
                <div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Utensils className="w-3 h-3 text-amber-600" />
                    <span>Regional Culinary Specialties</span>
                  </div>
                  <div className="text-xs text-slate-700 font-medium">
                    {dest.localFoodSpecialties.join(' · ')}
                  </div>
                </div>

                {/* Metrics */}
                <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-500">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Best Time</span>
                    <span className="font-semibold text-slate-800">{dest.bestTimeToVisit}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Daily Budget</span>
                    <span className="font-semibold text-slate-800 font-mono">~₹{dest.averageDailyBudgetInr} / day</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA: Flight Connectivity */}
            <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">
                Airport: {dest.nearestAirport.slice(0, 3)} ({dest.airportDistanceKm}km)
              </span>
              <button
                onClick={() => onSearchFlightsToDestination(dest.nearestAirport.slice(0, 3))}
                className="px-3.5 py-1.5 bg-[#071A33] hover:bg-[#1677D2] text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Plane className="w-3.5 h-3.5" />
                <span>Find Flights</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
