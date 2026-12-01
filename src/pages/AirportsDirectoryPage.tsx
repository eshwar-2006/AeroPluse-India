import React, { useState } from 'react';
import {
  ArrowLeft,
  Search,
  MapPin,
  Plane,
  UtensilsCrossed,
  Compass,
  Building,
} from 'lucide-react';
import { AIRPORTS } from '../data/mockData';

interface AirportsDirectoryPageProps {
  onBackToDashboard?: () => void;
  onSelectNearby5km?: (airportCode: string) => void;
  onSelectFlightsFrom?: (airportCode: string) => void;
}

export const AirportsDirectoryPage: React.FC<AirportsDirectoryPageProps> = ({
  onBackToDashboard,
  onSelectNearby5km,
  onSelectFlightsFrom,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const airportDetails: Record<string, any> = {
    DEL: {
      terminals: [
        'T1 (Low-Cost Domestic)',
        'T2 (Domestic)',
        'T3 (International & Domestic)',
      ],
      tag: 'Metro Hub',
      gps: '28.5562° N, 77.1000° E',
    },
    BOM: {
      terminals: [
        'T1 (Domestic)',
        'T2 (International & Domestic)',
      ],
      tag: 'Metro Hub',
      gps: '19.0896° N, 72.8656° E',
    },
    BLR: {
      terminals: [
        'T1 (Domestic)',
        'T2 (Garden Terminal - Intl & Domestic)',
      ],
      tag: 'Metro Hub',
      gps: '13.1986° N, 77.7066° E',
    },
    HYD: {
      terminals: [
        'Main Integrated Terminal (Domestic & International)',
        'Dedicated Haj & VIP Terminal',
      ],
      tag: 'Metro Hub',
      gps: '17.2403° N, 78.4294° E',
    },
    MAA: {
      terminals: [
        'T1 (Kamaraj Domestic)',
        'T2 (Anna International)',
      ],
      tag: 'Metro Hub',
      gps: '12.9941° N, 80.1709° E',
    },
    CCU: {
      terminals: [
        'Integrated Terminal (Domestic & International)',
      ],
      tag: 'Metro Hub',
      gps: '22.6547° N, 88.4467° E',
    },
    GOI: {
      terminals: [
        'Dabolim Terminal 1 (Domestic/Intl)',
        'MOPA Airport (GOX)',
      ],
      tag: 'Leisure Hub',
      gps: '15.3808° N, 73.8313° E',
    },
    COK: {
      terminals: [
        'T1 (Domestic)',
        'T2 (Executive)',
        'T3 (International)',
      ],
      tag: 'Solar-Powered Hub',
      gps: '10.1518° N, 76.3930° E',
    },
    JAI: {
      terminals: [
        'T1 (International & Cargo)',
        'T2 (Domestic Passenger)',
      ],
      tag: 'Heritage Hub',
      gps: '26.8242° N, 75.8122° E',
    },
  };

  const filteredAirports = AIRPORTS.filter((a) => {
    return (
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.state.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Airports & Terminal Directory</span>
        </span>
      </div>

      {/* Header and Search */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Indian Airports Directory
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              92 Hubs Tracked
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Terminals, geographic coordinates, and direct 5 km radius hotel & restaurant discovery.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search airport, city or state..."
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Airports 3-Column Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredAirports.map((airport) => {
          const detail = airportDetails[airport.code] || {
            terminals: [`Terminal 1 (${airport.isInternational ? 'Domestic & Intl' : 'Domestic'})`],
            tag: airport.isInternational ? 'International Hub' : 'Domestic Hub',
            gps: `${airport.latitude.toFixed(4)}° N, ${airport.longitude.toFixed(4)}° E`,
          };

          return (
            <div
              key={airport.code}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header: Code + City + Tag */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-bold font-mono text-sm border border-blue-200">
                      {airport.code}
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base leading-tight">
                        {airport.city}
                      </h3>
                      <p className="text-xs text-slate-400">{airport.state}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600">
                    {detail.tag}
                  </span>
                </div>

                {/* Airport Full Name */}
                <p className="text-xs font-medium text-slate-700 mt-3 line-clamp-1">
                  {airport.name}
                </p>

                {/* Active Terminals Box */}
                <div className="mt-3 bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Active Terminals
                  </span>
                  {detail.terminals.map((term: string, idx: number) => (
                    <p key={idx} className="text-[11px] text-slate-600 flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                      <span>{term}</span>
                    </p>
                  ))}
                </div>

                {/* GPS Coordinates */}
                <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-2.5 font-mono">
                  <Compass className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>GPS: {detail.gps}</span>
                </p>
              </div>

              {/* Action Buttons Row */}
              <div className="grid grid-cols-2 gap-2 mt-5 pt-3 border-t border-slate-100">
                <button
                  onClick={() => onSelectNearby5km && onSelectNearby5km(airport.code)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-amber-300 bg-amber-50/60 hover:bg-amber-100 text-amber-800 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <UtensilsCrossed className="w-3.5 h-3.5 text-amber-700" />
                  <span>Nearby 5 km</span>
                </button>
                <button
                  onClick={() => onSelectFlightsFrom && onSelectFlightsFrom(airport.code)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
                >
                  <Plane className="w-3.5 h-3.5" />
                  <span>Flights From</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
