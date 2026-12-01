import React, { useState } from 'react';
import {
  Landmark,
  Search,
  MapPin,
  Clock,
  ShieldAlert,
  Plane,
  ExternalLink,
  ShoppingBag,
  Sparkles,
  ChevronRight,
  Info,
  Calendar,
  Compass,
  ArrowRight,
  Award,
  Layers,
  Crown,
  Navigation,
  Car,
  Phone,
  Copy,
  Check,
  Route,
  ShieldCheck,
  Bus,
  Zap,
  Star,
  CheckCircle2,
  X,
} from 'lucide-react';
import { TEMPLES, TEMPLES_BY_AIRPORT, EXCLUSIVE_TEMPLE_IDOLS } from '../data/mockData';
import { Temple, ExclusiveTempleIdol, TempleCabOption } from '../types';

interface TempleExplorerPageProps {
  onSelectTempleForShops: (templeId: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const TempleExplorerPage: React.FC<TempleExplorerPageProps> = ({
  onSelectTempleForShops,
  onNavigateTab,
}) => {
  const [activeTab, setActiveTab] = useState<'directory' | 'by_airport' | 'exclusive_idols'>('by_airport');
  const [selectedAirportCode, setSelectedAirportCode] = useState<string>('HYD');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(TEMPLES[0]);
  const [selectedIdol, setSelectedIdol] = useState<ExclusiveTempleIdol | null>(EXCLUSIVE_TEMPLE_IDOLS[0]);
  const [copiedCoordinates, setCopiedCoordinates] = useState(false);
  const [cabRideType, setCabRideType] = useState<'one_way' | 'round_trip'>('one_way');
  const [selectedCabFilter, setSelectedCabFilter] = useState<string>('all');
  const [bookingModalCab, setBookingModalCab] = useState<TempleCabOption | null>(null);
  const [bookedSuccess, setBookedSuccess] = useState(false);
  const [passengerTerminal, setPassengerTerminal] = useState('Terminal 1 (Arrivals)');

  const filteredTemples = TEMPLES.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.presidingDeity.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === 'all' || t.state === selectedState;
    return matchesSearch && matchesState;
  });

  const currentAirportMapping =
    TEMPLES_BY_AIRPORT.find((a) => a.airportCode === selectedAirportCode) ||
    TEMPLES_BY_AIRPORT[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
            <Landmark className="w-4 h-4" />
            <span>Sacred Pilgrimage Directory & Airport Departure Guide</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Indian Temple Discovery & Darshan Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Verified temple timings, reachable shrines from arrival airports, and geographically exclusive sacred idols.
          </p>
        </div>

        {/* Quick Seva link */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Verified TTD & Endowments Gateways</span>
        </div>
      </div>

      {/* Top 3 Navigation Tabs (Addressing all 3 user requirements) */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('by_airport')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'by_airport'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Plane className="w-4 h-4" />
          <span>Temples Reachable From Airports</span>
        </button>

        <button
          onClick={() => setActiveTab('exclusive_idols')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'exclusive_idols'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Crown className="w-4 h-4" />
          <span>Exclusive Temple Idols & Unique Vigrahas</span>
        </button>

        <button
          onClick={() => setActiveTab('directory')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'directory'
              ? 'bg-[#0A192F] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Landmark className="w-4 h-4" />
          <span>All Sacred Shrines Directory</span>
        </button>
      </div>

      {/* TAB 1: TEMPLES REACHABLE FROM AIRPORTS (After Departure in Particular Airport) */}
      {activeTab === 'by_airport' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Airport Selector Bar */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">
                  Select Your Landing / Departure Airport
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  Available List of Temples Reachable from Major Indian Air Hubs
                </h3>
              </div>

              {/* Airport Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                {TEMPLES_BY_AIRPORT.map((air) => (
                  <button
                    key={air.airportCode}
                    onClick={() => setSelectedAirportCode(air.airportCode)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedAirportCode === air.airportCode
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {air.airportCode} ({air.temples.length} Temples)
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-600 pt-2 border-t border-slate-100">
              Showing direct pilgrimage routes departing from{' '}
              <strong className="text-slate-900">{currentAirportMapping.airportName}</strong>:
            </p>
          </div>

          {/* Temples List for the Selected Airport */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentAirportMapping.temples.map((temple) => (
              <div
                key={temple.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-md text-[10px] font-bold uppercase">
                      {temple.specialty}
                    </span>
                    <span className="text-xs font-bold text-blue-600 font-mono">
                      {temple.distanceKm} km from runway
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mt-3 group-hover:text-blue-600 transition-colors">
                    {temple.name}
                  </h3>

                  <div className="mt-3 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{temple.darshanSlot}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-medium text-slate-700">{temple.travelTime}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        const match = TEMPLES.find((t) => t.id === temple.id);
                        if (match) {
                          setSelectedTemple(match);
                          setActiveTab('directory');
                        }
                      }}
                      className="flex-1 py-2 px-3 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Map Directions & Cabs</span>
                    </button>

                    <button
                      onClick={() => onSelectTempleForShops(temple.id)}
                      className="py-2 px-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-colors flex items-center gap-1 cursor-pointer"
                      title="Pooja flowers, dhotis, & sacred items"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Pooja Stores</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: EXCLUSIVE TEMPLE IDOLS & UNIQUE SACRED VIGRAHAS SECTION (User explicitly requested) */}
      {activeTab === 'exclusive_idols' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-md">
            <div className="max-w-2xl space-y-2">
              <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
                Sacred Iconography & Rare Deities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Exclusive Temple Idols of India
              </h2>
              <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
                Unique sacred deities, monolithic single-rock formations, and divine manifestations that exist exclusively in specific holy spots across India.
              </p>
            </div>
          </div>

          {/* Grid of Exclusive Idols with Detail Modal/Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXCLUSIVE_TEMPLE_IDOLS.map((idol) => {
              const isSelected = selectedIdol?.id === idol.id;

              return (
                <div
                  key={idol.id}
                  onClick={() => setSelectedIdol(idol)}
                  className={`bg-white rounded-2xl p-6 border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? 'border-amber-500 ring-2 ring-amber-500/20 shadow-md bg-amber-50/20'
                      : 'border-slate-200/90 shadow-2xs hover:border-amber-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-200 uppercase">
                        Geographically Exclusive
                      </span>
                      <span className="text-xs font-bold text-slate-500 font-mono">
                        {idol.nearestAirportCode} ({idol.airportDistanceKm} km)
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 mt-3 leading-snug">
                      {idol.name}
                    </h3>

                    <p className="text-xs font-medium text-amber-800 mt-1">
                      {idol.templeName} &bull; {idol.location}
                    </p>

                    <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5 text-xs">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">
                          Sacred Material & Form
                        </span>
                        <p className="font-semibold text-slate-800">{idol.materialAndForm}</p>
                      </div>
                      <div className="pt-1.5 border-t border-slate-200/70">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">
                          Why It Exists Only Here
                        </span>
                        <p className="text-slate-600 line-clamp-3 leading-relaxed mt-0.5">
                          {idol.exclusivityReason}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium truncate">
                      Prasadam: <strong className="text-slate-800">{idol.sacredPrasadam.split('(')[0]}</strong>
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedIdol(idol);
                      }}
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed View Card for the Selected Sacred Idol */}
          {selectedIdol && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-sm space-y-5 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-amber-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      Sacred Exclusivity Dossier
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                    {selectedIdol.name}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Presiding Shrine: {selectedIdol.templeName} ({selectedIdol.location})
                  </p>
                </div>

                {selectedIdol.bookingUrl && (
                  <a
                    href={selectedIdol.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap self-start sm:self-auto"
                  >
                    <span>Official Darshan Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200/80 space-y-2">
                  <h4 className="font-bold text-amber-950 uppercase text-[11px] tracking-wider">
                    Exclusive Spiritual Phenomenon
                  </h4>
                  <p className="text-slate-700 leading-relaxed">
                    {selectedIdol.exclusivityReason}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <h4 className="font-bold text-slate-800 uppercase text-[11px] tracking-wider">
                    Historical & Theological Era
                  </h4>
                  <p className="text-slate-700 leading-relaxed">
                    {selectedIdol.historicalSignificance}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    Material / Stone Formation
                  </span>
                  <p className="font-bold text-slate-900 mt-1">{selectedIdol.materialAndForm}</p>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    Darshan Schedule
                  </span>
                  <p className="font-bold text-slate-900 mt-1">{selectedIdol.darshanTimings}</p>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    Sanctified Holy Prasadam
                  </span>
                  <p className="font-bold text-slate-900 mt-1">{selectedIdol.sacredPrasadam}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ALL SACRED SHRINES DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Filter and Search Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Yadadri, Tirupati, Srisailam, Chilkur..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
              <span className="text-xs text-slate-500 font-medium shrink-0">State:</span>
              {['all', 'Telangana', 'Andhra Pradesh'].map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedState(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedState === st
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {st === 'all' ? 'All Shrines' : st}
                </button>
              ))}
            </div>
          </div>

          {/* Grid: Master List on Left + Selected Temple Detail on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left List */}
            <div className="lg:col-span-5 space-y-3 max-h-[750px] overflow-y-auto pr-1">
              {filteredTemples.map((temple) => {
                const isSelected = selectedTemple?.id === temple.id;
                return (
                  <div
                    key={temple.id}
                    onClick={() => setSelectedTemple(temple)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-50/70 border-amber-300 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-amber-200 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wide">
                          {temple.city}, {temple.state}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                          {temple.name}
                        </h3>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 mt-1 ${isSelected ? 'text-amber-700' : 'text-slate-300'}`}
                      />
                    </div>

                    <div className="mt-2 text-xs text-slate-600 line-clamp-2">
                      {temple.description}
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1 font-medium text-slate-700">
                        <Plane className="w-3 h-3 text-blue-600" />
                        {temple.nearestAirport.slice(0, 3)} ({temple.airportDistanceKm} km)
                      </span>
                      <span>{temple.entryFee.split('|')[0]}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Detail Pane */}
            {selectedTemple && (
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                      {selectedTemple.city}, {selectedTemple.state}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      {selectedTemple.name}
                    </h2>
                    <div className="text-xs text-slate-600 font-medium mt-1">
                      Presiding Deity: <strong className="text-slate-800">{selectedTemple.presidingDeity}</strong>
                    </div>
                  </div>

                  {selectedTemple.onlineDarshanBookingUrl && (
                    <a
                      href={selectedTemple.onlineDarshanBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>Book Seva Pass</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedTemple.description}
                </p>

                {/* Timings & Dress Code Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200/60 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase tracking-wider">
                      <Clock className="w-4 h-4 text-amber-700" />
                      <span>Verified Darshan Timings</span>
                    </div>
                    <div className="text-xs text-slate-800 font-semibold pt-1">
                      {selectedTemple.darshanTimings}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wider">
                      <ShieldAlert className="w-4 h-4 text-slate-600" />
                      <span>Strict Dress Code</span>
                    </div>
                    <div className="text-xs text-slate-700 pt-1 leading-relaxed">
                      {selectedTemple.dressCode}
                    </div>
                  </div>
                </div>

                {/* 1. TRANSIT & AIRPORT CONNECTIVITY OVERVIEW */}
                <div className="p-4 bg-sky-50/60 rounded-xl border border-sky-200/60 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <Plane className="w-4 h-4" />
                    <span>Transit & Airport Connectivity</span>
                  </div>
                  <div className="text-xs text-slate-700 leading-relaxed">
                    <strong>Nearest Airport:</strong> {selectedTemple.nearestAirport} ({selectedTemple.airportDistanceKm} km from temple).
                  </div>
                  <div className="text-xs text-slate-600 leading-relaxed">
                    {selectedTemple.travelTips}
                  </div>
                </div>

                {/* 2. TEMPLE LOCATION & INTERACTIVE GOOGLE MAPS DIRECTIONS */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50/70 via-sky-50/40 to-white border border-emerald-200/80 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-emerald-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                        <Navigation className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                          Temple Location & Map Directions
                        </h3>
                        <span className="text-[11px] text-slate-500 font-medium">
                          Direct live route navigation to holy sanctum
                        </span>
                      </div>
                    </div>

                    {selectedTemple.coordinates && (
                      <button
                        onClick={() => {
                          const text = `${selectedTemple.coordinates?.lat}, ${selectedTemple.coordinates?.lng}`;
                          navigator.clipboard?.writeText(text);
                          setCopiedCoordinates(true);
                          setTimeout(() => setCopiedCoordinates(false), 2000);
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer w-fit"
                        title="Copy GPS Coordinates"
                      >
                        {copiedCoordinates ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">Copied GPS</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>
                              {selectedTemple.coordinates.lat.toFixed(4)}° N, {selectedTemple.coordinates.lng.toFixed(4)}° E
                            </span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Physical Address & Road Distance Stats */}
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-2 text-xs text-slate-700">
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900">Physical Location Address:</strong>{' '}
                        <span>{selectedTemple.locationAddress || `${selectedTemple.city}, ${selectedTemple.state}`}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-100/70 text-emerald-900 font-semibold">
                        <Route className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Distance: {selectedTemple.airportDistanceKm} km from runway</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-100/70 text-blue-900 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-blue-700" />
                        <span>Est. Driving Time: {selectedTemple.estimatedDriveTime || `~${Math.round(selectedTemple.airportDistanceKm * 1.3)} mins`}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>Route Traffic: Fast Moving</span>
                      </div>
                    </div>
                  </div>

                  {/* Highway Corridor Milestones */}
                  {selectedTemple.routeHighlights && selectedTemple.routeHighlights.length > 0 && (
                    <div className="bg-white/90 rounded-xl p-3.5 border border-emerald-100/90 space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                        Airport to Temple Highway Route Highlights
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {selectedTemple.routeHighlights.map((step, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-2 bg-slate-50/80 rounded-lg text-[11px] text-slate-700 border border-slate-100"
                          >
                            <span className="w-4 h-4 rounded-full bg-emerald-600 text-white font-bold text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="leading-snug">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Maps Action Buttons */}
                  <div className="pt-1 flex flex-col sm:flex-row items-center gap-2.5">
                    <a
                      href={selectedTemple.googleMapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selectedTemple.name + ' ' + selectedTemple.city)}&travelmode=driving`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer group"
                    >
                      <Navigation className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      <span>Open Google Maps Directions & GPS Navigation</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>

                    <button
                      onClick={() => {
                        const el = document.getElementById('airport-cabs-directory');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full sm:w-auto py-2.5 px-4 bg-white hover:bg-slate-50 border border-emerald-300 text-emerald-800 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Car className="w-4 h-4 text-emerald-600" />
                      <span>View Available Cabs (Uber/Ola)</span>
                    </button>
                  </div>
                </div>

                {/* 3. AVAILABLE LOCAL CABS, OLA, UBER & AIRPORT MOBILITY (User Explicitly Requested) */}
                <div id="airport-cabs-directory" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                          <Car className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                            Available Airport Cabs & Pilgrim Transit
                          </h3>
                          <p className="text-[11px] text-slate-500 font-medium">
                            Live taxi booths, Ola, Uber, and government verified prepaid cabs to {selectedTemple.name.split('(')[0].trim()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Trip Type Selector (One-Way vs Roundtrip with Darshan Wait) */}
                    <div className="flex items-center bg-slate-100 p-1 rounded-xl shrink-0 self-start sm:self-center">
                      <button
                        onClick={() => setCabRideType('one_way')}
                        className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          cabRideType === 'one_way'
                            ? 'bg-white text-blue-700 shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        One-Way Drop
                      </button>
                      <button
                        onClick={() => setCabRideType('round_trip')}
                        className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          cabRideType === 'round_trip'
                            ? 'bg-white text-blue-700 shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Roundtrip + 4h Wait
                      </button>
                    </div>
                  </div>

                  {/* Filter Pills for Cab Providers */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {['all', 'Uber', 'Ola', 'Airport Prepaid Taxi', 'MakeMyTrip Outstation', 'State RTC AC Bus'].map(
                      (provider) => (
                        <button
                          key={provider}
                          onClick={() => setSelectedCabFilter(provider)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                            selectedCabFilter === provider
                              ? 'bg-blue-600 text-white shadow-2xs'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                          }`}
                        >
                          {provider === 'all' ? 'All Transit' : provider}
                        </button>
                      )
                    )}
                  </div>

                  {/* Cabs Listing */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {(selectedTemple.cabOptions || [])
                      .filter((c) => selectedCabFilter === 'all' || c.provider === selectedCabFilter)
                      .map((cab) => {
                        const fareDisplay =
                          cabRideType === 'round_trip' && cab.roundTripWithWaitInr
                            ? `₹${cab.roundTripWithWaitInr.toLocaleString('en-IN')} (Roundtrip)`
                            : cab.fareRangeText;

                        return (
                          <div
                            key={cab.id}
                            className="p-4 rounded-xl border border-slate-200/90 hover:border-blue-300 hover:shadow-xs transition-all bg-white flex flex-col justify-between space-y-3"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                                        cab.provider === 'Uber'
                                          ? 'bg-black text-white'
                                          : cab.provider === 'Ola'
                                          ? 'bg-yellow-400 text-slate-900'
                                          : cab.provider === 'Airport Prepaid Taxi'
                                          ? 'bg-emerald-600 text-white'
                                          : cab.provider === 'MakeMyTrip Outstation'
                                          ? 'bg-red-600 text-white'
                                          : 'bg-blue-600 text-white'
                                      }`}
                                    >
                                      {cab.provider}
                                    </span>
                                    <span className="flex items-center gap-1 text-[11px] font-bold text-amber-600">
                                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                                      {cab.rating}
                                    </span>
                                  </div>
                                  <h4 className="text-xs font-bold text-slate-900 mt-1.5">
                                    {cab.vehicleType}
                                  </h4>
                                </div>

                                <div className="text-right">
                                  <div className="text-sm font-extrabold text-slate-900 font-mono">
                                    {fareDisplay}
                                  </div>
                                  <span className="text-[10px] text-slate-400 font-medium">
                                    {cabRideType === 'round_trip' ? 'Incl. waiting' : 'Base toll incl.'}
                                  </span>
                                </div>
                              </div>

                              <div className="mt-2.5 space-y-1 text-xs text-slate-600">
                                <div className="flex items-center gap-1.5 text-[11px]">
                                  <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span>Pickup ETA: <strong className="text-slate-800">{cab.eta}</strong></span>
                                </div>
                                <div className="flex items-center gap-1.5 text-[11px]">
                                  <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span className="truncate">{cab.pickupZone}</span>
                                </div>
                              </div>

                              {/* Perks Badges */}
                              <div className="mt-2.5 flex flex-wrap gap-1">
                                {cab.perks.map((perk, pIdx) => (
                                  <span
                                    key={pIdx}
                                    className="px-2 py-0.5 bg-slate-50 border border-slate-100 rounded text-[10px] font-medium text-slate-600"
                                  >
                                    {perk}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Booking Action */}
                            <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                              {cab.bookingType === 'counter' ? (
                                <a
                                  href={cab.contactPhone ? `tel:${cab.contactPhone}` : cab.bookingUrl}
                                  className="w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-center"
                                >
                                  <Phone className="w-3.5 h-3.5" />
                                  <span>Call Prepaid Taxi Desk</span>
                                </a>
                              ) : (
                                <button
                                  onClick={() => {
                                    setBookingModalCab(cab);
                                    setBookedSuccess(false);
                                  }}
                                  className="w-full py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                                >
                                  <Car className="w-3.5 h-3.5" />
                                  <span>Book {cab.provider} Cab</span>
                                  <ExternalLink className="w-3 h-3 opacity-80" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>

                  {/* Airport Terminal Pickup Tip */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800">Airport Pickup Guidance:</strong> Follow terminal directional signs to the App-Cab pickup lounge (Level 1, Pillars 12–18). For official government prepaid taxi vouchers, approach Booth 4 at the arrival concourse before exiting the glass doors.
                    </div>
                  </div>
                </div>

                {/* Action Bar: View Essentials */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Pooja materials, flowers, & traditional attire shops verified around this temple
                  </span>
                  <button
                    onClick={() => onSelectTempleForShops(selectedTemple.id)}
                    className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-xs"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>View Nearby Verified Shops</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CAB BOOKING MODAL */}
      {bookingModalCab && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
                  <Car className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Book {bookingModalCab.provider} Ride
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    Direct airport to {selectedTemple?.name.split('(')[0].trim()}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setBookingModalCab(null)}
                className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {bookedSuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Ride Requested Successfully!
                </h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">
                  Your chauffeur dispatch request is routed to {bookingModalCab.provider}. Driver details will arrive via SMS & WhatsApp.
                </p>
                <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-medium">
                  Pickup: <strong>{passengerTerminal} • {bookingModalCab.pickupZone}</strong>
                </div>
                <div className="pt-2 flex justify-center gap-2">
                  <a
                    href={bookingModalCab.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5"
                  >
                    <span>Open {bookingModalCab.provider} App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => setBookingModalCab(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3 bg-slate-50 rounded-xl space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Service:</span>
                    <strong className="text-slate-900">{bookingModalCab.vehicleType}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Estimated Tariff:</span>
                    <strong className="text-emerald-700 font-mono">
                      {cabRideType === 'round_trip' && bookingModalCab.roundTripWithWaitInr
                        ? `₹${bookingModalCab.roundTripWithWaitInr.toLocaleString('en-IN')} (Roundtrip + 4h wait)`
                        : bookingModalCab.fareRangeText}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Pickup ETA:</span>
                    <strong className="text-slate-900">{bookingModalCab.eta}</strong>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Airport Arrival Terminal:
                    </label>
                    <select
                      value={passengerTerminal}
                      onChange={(e) => setPassengerTerminal(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
                    >
                      <option>Terminal 1 (Domestic Arrivals)</option>
                      <option>Terminal 2 (Domestic & International)</option>
                      <option>Terminal 3 (International Arrivals)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Assigned Pickup Stand:
                    </label>
                    <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-900 font-medium">
                      {bookingModalCab.pickupZone}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    onClick={() => setBookingModalCab(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setBookedSuccess(true)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>Confirm Ride Request</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
