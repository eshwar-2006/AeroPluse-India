import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Activity,
  IndianRupee,
  TrendingDown,
  TrendingUp,
  Plane,
  Database,
  SlidersHorizontal,
  RotateCw,
  Radio,
  CheckCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import { LIVE_BOOKING_TICKS } from '../data/mockData';
import { LiveBookingTick } from '../types';

interface LiveAirfareIndexPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const LiveAirfareIndexPage: React.FC<LiveAirfareIndexPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [isDemoSimulation, setIsDemoSimulation] = useState(false);
  const [telemetryTimestamp, setTelemetryTimestamp] = useState('12:20 pm');
  const [ticks, setTicks] = useState<LiveBookingTick[]>(LIVE_BOOKING_TICKS);
  const [isLiveStreaming, setIsLiveStreaming] = useState(true);

  // Simulation dynamics
  const [indexValue, setIndexValue] = useState(96.71);
  const [avgFare, setAvgFare] = useState(5086);
  const [lowestFare, setLowestFare] = useState(2529);
  const [highestFare, setHighestFare] = useState(11641);
  const [flightsTracked, setFlightsTracked] = useState(175);
  const [dataPoints, setDataPoints] = useState(860);

  // Auto-streaming ticker every 3.5s
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      const routesPool = [
        { flight: '6E 214', route: 'DEL → BOM', fare: 4190, seat: 'Economy' },
        { flight: 'AI 806', route: 'BOM → DEL', fare: 4650, seat: 'Economy' },
        { flight: 'QP 1102', route: 'BLR → GOI', fare: 2980, seat: 'Economy' },
        { flight: 'IX 449', route: 'HYD → DEL', fare: 3840, seat: 'Economy' },
        { flight: 'SG 3012', route: 'DEL → CCU', fare: 5120, seat: 'Economy' },
        { flight: '6E 502', route: 'HYD → BLR', fare: 2450, seat: 'Economy' },
        { flight: 'AI 641', route: 'BOM → MAA', fare: 3950, seat: 'Economy' },
      ];
      const randomItem = routesPool[Math.floor(Math.random() * routesPool.length)];
      const newTick: LiveBookingTick = {
        id: `tick-${Date.now()}`,
        flightCode: randomItem.flight,
        route: randomItem.route,
        fareInr: randomItem.fare + (isDemoSimulation ? Math.floor((Math.random() - 0.5) * 300) : 0),
        seatClass: randomItem.seat,
        timeAgo: 'Just now',
      };

      setTicks((prev) => [newTick, ...prev.slice(0, 7)]);
      if (isDemoSimulation) {
        setIndexValue((prev) => +(prev + (Math.random() - 0.48) * 0.15).toFixed(2));
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isLiveStreaming, isDemoSimulation]);

  const handleRefreshTelemetry = () => {
    const now = new Date();
    setTelemetryTimestamp(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    setDataPoints((prev) => prev + 12);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Breadcrumb & Back Link */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <button
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </button>
        <span className="text-[11px] text-slate-400">
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Live Airfare Index / Demo Index</span>
        </span>
      </div>

      {/* Hero Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>LIVE REAL-TIME INDEX TELEMETRY</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">Updated: {telemetryTimestamp}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            India's Live Airfare Price Index
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Real-time streaming index aggregating domestic airline reservation buckets across 18 key hubs.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsDemoSimulation(!isDemoSimulation)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
              isDemoSimulation
                ? 'bg-amber-500 text-white border-amber-600 shadow-md shadow-amber-500/20'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isDemoSimulation ? 'Simulation Active' : 'Demo Simulation Mode'}</span>
          </button>
          <button
            onClick={handleRefreshTelemetry}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Refresh Telemetry</span>
          </button>
        </div>
      </div>

      {/* 6 Key Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Stat 1: Airfare Index */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Airfare Index</span>
            <div className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {indexValue.toFixed(2)}
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>+0.09 vs baseline</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: {telemetryTimestamp}</span>
        </div>

        {/* Stat 2: Average Fare */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Average Fare</span>
            <div className="w-6 h-6 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ {avgFare.toLocaleString('en-IN')}
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>1.2% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: {telemetryTimestamp}</span>
        </div>

        {/* Stat 3: Lowest Fare */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Lowest Fare</span>
            <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingDown className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ {lowestFare.toLocaleString('en-IN')}
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-emerald-600">
            <TrendingDown className="w-3 h-3" />
            <span>20.3% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: {telemetryTimestamp}</span>
        </div>

        {/* Stat 4: Highest Fare */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Highest Fare</span>
            <div className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ {highestFare.toLocaleString('en-IN')}
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-rose-600">
            <TrendingUp className="w-3 h-3" />
            <span>9.9% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: {telemetryTimestamp}</span>
        </div>

        {/* Stat 5: Flights Tracked */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Flights Tracked</span>
            <div className="w-6 h-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Plane className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {flightsTracked}
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>50.1% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: {telemetryTimestamp}</span>
        </div>

        {/* Stat 6: Data Points */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Data Points</span>
            <div className="w-6 h-6 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <Database className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 font-mono tabular-nums">
            {dataPoints}
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>48.7% vs previous 7 days</span>
          </div>
          <span className="block text-[10px] text-slate-400 mt-2">Updated: {telemetryTimestamp}</span>
        </div>
      </div>

      {/* 4 Sector Index Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Sector 1: Metro Trunk */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            Metro Trunk Corridor
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">98.40</span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              ▲ 0.3%
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            High frequency routes (DEL-BOM-BLR)
          </p>
        </div>

        {/* Sector 2: Regional Tier-2 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            Regional Tier-2 Index
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">92.10</span>
            <span className="text-xs font-semibold text-red-500 flex items-center">
              ▼ 1.8%
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            IXC, PAT, IDR, NAG, LKO
          </p>
        </div>

        {/* Sector 3: Leisure & Tourist */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            Leisure & Tourist Index
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">109.80</span>
            <span className="text-xs font-semibold text-blue-600 flex items-center">
              ▲ 4.2%
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            GOI, SXR, COK, IXZ holiday routes
          </p>
        </div>

        {/* Sector 4: UDAN Connectivity */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            UDAN Connectivity Index
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">88.50</span>
            <span className="text-xs font-semibold text-red-500 flex items-center">
              ▼ 0.9%
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Govt-subsidized regional routes
          </p>
        </div>
      </div>

      {/* Live Booking Feed Ticker */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
            </span>
            <h2 className="text-sm font-bold text-slate-900">
              Live Booking Feed Ticker
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-slate-400">Updates every 3-5 seconds</span>
            <button
              onClick={() => setIsLiveStreaming(!isLiveStreaming)}
              className="text-[11px] font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              {isLiveStreaming ? 'Pause Stream' : 'Resume'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {ticks.map((tick) => (
            <div
              key={tick.id}
              className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-between hover:bg-white hover:shadow-xs transition-all animate-in fade-in slide-in-from-top-1"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 font-mono">
                    {tick.flightCode}
                  </span>
                  <span className="text-xs font-semibold text-slate-800">{tick.route}</span>
                </div>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                  <span>{tick.seatClass}</span>
                  <span>•</span>
                  <span>{tick.timeAgo}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-slate-900 font-mono">
                  ₹ {tick.fareInr.toLocaleString('en-IN')}
                </span>
                <span className="block text-[10px] text-emerald-600 font-medium">Booked</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
