import React, { useState } from 'react';
import {
  Plane,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  Compass,
  Landmark,
  Radio,
  Bell,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  MapPin,
  Clock,
  ArrowLeftRight,
  RotateCw,
  Activity,
  IndianRupee,
  Database,
  UtensilsCrossed,
  Palmtree,
  Bus,
} from 'lucide-react';
import { AIRPORTS, POPULAR_ROUTES, TEMPLES, DESTINATIONS } from '../data/mockData';

interface HomePageProps {
  onSearchFlights: (params: { origin: string; destination: string; travelDate: string; cabinClass: string }) => void;
  onNavigateTab: (tab: string) => void;
  onOpenChat: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSearchFlights,
  onNavigateTab,
  onOpenChat,
}) => {
  const [tripType, setTripType] = useState<'One Way' | 'Round Trip' | 'Multi-City'>('One Way');
  const [origin, setOrigin] = useState('DEL');
  const [destination, setDestination] = useState('BOM');
  const [departureDate, setDepartureDate] = useState('2026-10-20');
  const [passengers, setPassengers] = useState('1 Adult');
  const [cabinClass, setCabinClass] = useState('Economy');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleSwapAirports = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchFlights({
      origin,
      destination,
      travelDate: departureDate,
      cabinClass: cabinClass.toLowerCase(),
    });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Blue Hero Card matching Screenshot */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#174EA6] via-[#1A73E8] to-[#1E88E5] text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg">
        {/* Airplane silhouette watermark background */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none transform translate-x-12">
          <Plane className="w-[380px] h-[380px] -rotate-45" />
        </div>

        <div className="relative max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-3.5">
            <div className="bg-white rounded-2xl p-1.5 sm:p-2 shadow-md inline-flex items-center justify-center">
              <img
                src="/assets/aistudio/image_89e5813e.png"
                alt="AeroPulse India"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                AeroPulse India
              </h1>
              <p className="text-xs sm:text-sm text-sky-200 font-semibold tracking-wide">
                Your Journey. Smarter. Every Mile.
              </p>
            </div>
          </div>
          <p className="text-sm sm:text-base text-blue-100 font-medium">
            Track fares. Compare airlines. Plan smarter.
          </p>

          {/* Telemetry Pills */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>LIVE DATA — Last updated: 12:20 pm</span>
            </div>

            <div className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              Records today: <span className="font-mono">2,173</span>
            </div>

            <button
              onClick={handleRefresh}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-xs font-semibold text-white transition-all cursor-pointer"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh Data</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6 KPI Stat Cards matching Screenshot */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Stat 1: Airfare Index */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Airfare Index</span>
            <div className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            96.71
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>+0.09 vs baseline</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: 12:20 pm</span>
        </div>

        {/* Stat 2: Average Fare */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Average Fare</span>
            <div className="w-6 h-6 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ 5,086
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>1.2% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: 12:20 pm</span>
        </div>

        {/* Stat 3: Lowest Fare */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Lowest Fare</span>
            <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingDown className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ 2,529
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-emerald-600">
            <TrendingDown className="w-3 h-3" />
            <span>20.3% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: 12:20 pm</span>
        </div>

        {/* Stat 4: Highest Fare */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Highest Fare</span>
            <div className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ 11,641
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-rose-600">
            <TrendingUp className="w-3 h-3" />
            <span>9.9% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: 12:20 pm</span>
        </div>

        {/* Stat 5: Flights Tracked */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Flights Tracked</span>
            <div className="w-6 h-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Plane className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            175
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>50.1% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: 12:20 pm</span>
        </div>

        {/* Stat 6: Data Points */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Data Points</span>
            <div className="w-6 h-6 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <Database className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            860
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>48.7% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: 12:20 pm</span>
        </div>
      </div>

      {/* Flight Search Card matching Screenshot */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
        {/* Trip type tabs */}
        <div className="flex items-center gap-2">
          {(['One Way', 'Round Trip', 'Multi-City'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setTripType(tab)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                tripType === tab
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Inputs Form */}
        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* FROM Input (4 cols) */}
            <div className="md:col-span-3 bg-slate-50 rounded-2xl p-3 border border-slate-200 hover:border-slate-300 transition-colors">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                FROM
              </label>
              <div className="flex items-center justify-between mt-1">
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="bg-transparent text-sm font-bold text-slate-900 w-full focus:outline-none cursor-pointer"
                >
                  <option value="DEL">Delhi (DEL)</option>
                  <option value="BOM">Mumbai (BOM)</option>
                  <option value="BLR">Bengaluru (BLR)</option>
                  <option value="HYD">Hyderabad (HYD)</option>
                  <option value="MAA">Chennai (MAA)</option>
                  <option value="CCU">Kolkata (CCU)</option>
                  <option value="GOI">Goa (GOI)</option>
                </select>
                <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
              </div>
            </div>

            {/* SWAP BUTTON (1 col) */}
            <div className="hidden md:flex md:col-span-1 justify-center">
              <button
                type="button"
                onClick={handleSwapAirports}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-transform active:rotate-180 cursor-pointer"
                title="Swap origin and destination"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* TO Input (3 cols) */}
            <div className="md:col-span-3 bg-slate-50 rounded-2xl p-3 border border-slate-200 hover:border-slate-300 transition-colors">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                TO
              </label>
              <div className="flex items-center justify-between mt-1">
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="bg-transparent text-sm font-bold text-slate-900 w-full focus:outline-none cursor-pointer"
                >
                  <option value="BOM">Mumbai (BOM)</option>
                  <option value="DEL">Delhi (DEL)</option>
                  <option value="BLR">Bengaluru (BLR)</option>
                  <option value="HYD">Hyderabad (HYD)</option>
                  <option value="GOI">Goa (GOI)</option>
                  <option value="JAI">Jaipur (JAI)</option>
                  <option value="VNS">Varanasi (VNS)</option>
                </select>
                <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
              </div>
            </div>

            {/* DEPARTURE DATE (2 cols) */}
            <div className="md:col-span-2 bg-slate-50 rounded-2xl p-3 border border-slate-200 hover:border-slate-300 transition-colors">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                DEPARTURE DATE
              </label>
              <div className="flex items-center justify-between mt-1">
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-900 w-full focus:outline-none cursor-pointer"
                />
                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </div>
            </div>

            {/* PASSENGERS (2 cols) */}
            <div className="md:col-span-1 bg-slate-50 rounded-2xl p-3 border border-slate-200 hover:border-slate-300 transition-colors">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                PASSENGERS
              </label>
              <select
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-900 w-full focus:outline-none cursor-pointer mt-1"
              >
                <option value="1 Adult">1 Adult</option>
                <option value="2 Adults">2 Adults</option>
                <option value="3 Adults">3 Adults</option>
              </select>
            </div>

            {/* CABIN CLASS (2 cols) */}
            <div className="md:col-span-2 bg-slate-50 rounded-2xl p-3 border border-slate-200 hover:border-slate-300 transition-colors">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                CABIN CLASS
              </label>
              <select
                value={cabinClass}
                onChange={(e) => setCabinClass(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-900 w-full focus:outline-none cursor-pointer mt-1"
              >
                <option value="economy">Economy</option>
                <option value="premium_economy">Premium Economy</option>
                <option value="business">Business</option>
              </select>
            </div>
          </div>

          {/* Full-width Search Flights Button */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.002]"
          >
            <Plane className="w-4 h-4 -rotate-45" />
            <span>Search Flights</span>
          </button>
        </form>
      </div>

      {/* Popular Corridors Quick Select */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Popular Trunk Corridors
            </h2>
            <p className="text-xs text-slate-500">
              Live non-stop fares across high-frequency routes
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('route-analysis')}
            className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Analyze Routes</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {POPULAR_ROUTES.map((route) => (
            <button
              key={`${route.from}-${route.to}`}
              onClick={() => {
                setOrigin(route.from);
                setDestination(route.to);
                onSearchFlights({
                  origin: route.from,
                  destination: route.to,
                  travelDate: departureDate,
                  cabinClass: 'economy',
                });
              }}
              className="p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-200 text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 font-mono">
                <span>{route.from} → {route.to}</span>
              </div>
              <span className="text-[11px] text-slate-400 block truncate">
                {route.fromCity} to {route.toCity}
              </span>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60">
                <span className="text-xs font-bold font-mono text-slate-900">
                  ₹ {route.price.toLocaleString('en-IN')}
                </span>
                <span className={`text-[10px] font-semibold ${route.changePercent < 0 ? 'text-emerald-600' : 'text-blue-600'}`}>
                  {route.changePercent < 0 ? '▼' : '▲'} {Math.abs(route.changePercent)}%
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Holiday Packages */}
        <div
          onClick={() => onNavigateTab('holiday-packages')}
          className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Palmtree className="w-5 h-5" />
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 uppercase">
              NEW FEATURE
            </span>
            <h3 className="font-bold text-slate-900 text-base mt-2">
              Holiday Packages & Trip Planner
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Curated itineraries for Goa, Munnar, Jaipur, Kashmir & Dubai with real-time flight bundles and compare tools.
            </p>
          </div>
          <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 mt-4 group-hover:translate-x-1 transition-transform">
            <span>Explore Packages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Card 2: Nearby 5km */}
        <div
          onClick={() => onNavigateTab('nearby-5km')}
          className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700 uppercase">
              STRICT 5KM RADIUS
            </span>
            <h3 className="font-bold text-slate-900 text-base mt-2">
              Nearby Hotels & Restaurants
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Interactive 5 km geographic radar map with concentric rings to discover hotels and restaurants around DEL, BOM, BLR, and HYD.
            </p>
          </div>
          <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 mt-4 group-hover:translate-x-1 transition-transform">
            <span>Open Radar Map</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Card 3: Smart Budget AI */}
        <div
          onClick={() => onNavigateTab('smart-budget-ai')}
          className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-700 uppercase">
              SMART OPTIMIZER
            </span>
            <h3 className="font-bold text-slate-900 text-base mt-2">
              AI Budget Recommender
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Give your budget in INR and get 3 side-by-side plans (Saver, Balanced, Luxury) factoring in flights, transit hotels, and dining.
            </p>
          </div>
          <span className="text-xs font-semibold text-purple-600 flex items-center gap-1 mt-4 group-hover:translate-x-1 transition-transform">
            <span>Optimize Budget</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
};
