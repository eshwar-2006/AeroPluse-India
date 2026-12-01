import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  Plane,
  Clock,
  Layers,
  ChevronDown,
} from 'lucide-react';

interface RouteAnalysisPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const RouteAnalysisPage: React.FC<RouteAnalysisPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [selectedRoute, setSelectedRoute] = useState('DEL-BOM');

  const routes = [
    { id: 'DEL-BOM', label: 'DEL (Delhi) ⇄ BOM (Mumbai)' },
    { id: 'HYD-DEL', label: 'HYD (Hyderabad) ⇄ DEL (Delhi)' },
    { id: 'BLR-DEL', label: 'BLR (Bengaluru) ⇄ DEL (Delhi)' },
    { id: 'BOM-GOI', label: 'BOM (Mumbai) ⇄ GOI (Goa)' },
    { id: 'BLR-MAA', label: 'BLR (Bengaluru) ⇄ MAA (Chennai)' },
  ];

  // Route specific metrics
  const routeMetrics: Record<string, any> = {
    'DEL-BOM': {
      title: 'DEL ⇄ BOM',
      avgFare: 4250,
      lowestFare: 2890,
      lowestCarriers: 'Akasa Air / SpiceJet',
      routeIndex: 102.4,
      dailyFlights: 124,
      frequency: 'Every 15-20 mins',
      volatilityPoints: [
        { day: '13 Oct', fare: 4450 },
        { day: '14 Oct', fare: 4390 },
        { day: '15 Oct', fare: 4520 },
        { day: '16 Oct', fare: 4300 },
        { day: '17 Oct', fare: 4280 },
        { day: '18 Oct', fare: 4310 },
        { day: '19 Oct', fare: 4250 },
      ],
      airlineShares: [
        { name: 'IndiGo', percent: 54, flights: '68 daily', color: 'bg-blue-600' },
        { name: 'Air India', percent: 26, flights: '32 daily', color: 'bg-red-500' },
        { name: 'Akasa Air', percent: 12, flights: '15 daily', color: 'bg-orange-500' },
        { name: 'SpiceJet & AI Express', percent: 8, flights: '9 daily', color: 'bg-amber-600' },
      ],
    },
    'HYD-DEL': {
      title: 'HYD ⇄ DEL',
      avgFare: 4890,
      lowestFare: 3450,
      lowestCarriers: 'IndiGo / Akasa Air',
      routeIndex: 98.2,
      dailyFlights: 76,
      frequency: 'Every 25-30 mins',
      volatilityPoints: [
        { day: '13 Oct', fare: 5100 },
        { day: '14 Oct', fare: 4950 },
        { day: '15 Oct', fare: 4890 },
        { day: '16 Oct', fare: 4800 },
        { day: '17 Oct', fare: 4850 },
        { day: '18 Oct', fare: 4920 },
        { day: '19 Oct', fare: 4890 },
      ],
      airlineShares: [
        { name: 'IndiGo', percent: 58, flights: '44 daily', color: 'bg-blue-600' },
        { name: 'Air India', percent: 28, flights: '21 daily', color: 'bg-red-500' },
        { name: 'Akasa Air', percent: 14, flights: '11 daily', color: 'bg-orange-500' },
      ],
    },
    'BLR-DEL': {
      title: 'BLR ⇄ DEL',
      avgFare: 5450,
      lowestFare: 3820,
      lowestCarriers: 'Akasa Air',
      routeIndex: 104.1,
      dailyFlights: 98,
      frequency: 'Every 20 mins',
      volatilityPoints: [
        { day: '13 Oct', fare: 5600 },
        { day: '14 Oct', fare: 5500 },
        { day: '15 Oct', fare: 5750 },
        { day: '16 Oct', fare: 5400 },
        { day: '17 Oct', fare: 5380 },
        { day: '18 Oct', fare: 5420 },
        { day: '19 Oct', fare: 5450 },
      ],
      airlineShares: [
        { name: 'IndiGo', percent: 52, flights: '51 daily', color: 'bg-blue-600' },
        { name: 'Air India', percent: 30, flights: '29 daily', color: 'bg-red-500' },
        { name: 'Akasa Air', percent: 18, flights: '18 daily', color: 'bg-orange-500' },
      ],
    },
    'BOM-GOI': {
      title: 'BOM ⇄ GOI',
      avgFare: 3250,
      lowestFare: 2190,
      lowestCarriers: 'SpiceJet',
      routeIndex: 112.5,
      dailyFlights: 42,
      frequency: 'Every 40 mins',
      volatilityPoints: [
        { day: '13 Oct', fare: 3100 },
        { day: '14 Oct', fare: 3200 },
        { day: '15 Oct', fare: 3450 },
        { day: '16 Oct', fare: 3280 },
        { day: '17 Oct', fare: 3190 },
        { day: '18 Oct', fare: 3350 },
        { day: '19 Oct', fare: 3250 },
      ],
      airlineShares: [
        { name: 'IndiGo', percent: 48, flights: '20 daily', color: 'bg-blue-600' },
        { name: 'AI Express', percent: 26, flights: '11 daily', color: 'bg-amber-600' },
        { name: 'Akasa Air', percent: 14, flights: '6 daily', color: 'bg-orange-500' },
        { name: 'SpiceJet', percent: 12, flights: '5 daily', color: 'bg-red-500' },
      ],
    },
    'BLR-MAA': {
      title: 'BLR ⇄ MAA',
      avgFare: 2450,
      lowestFare: 1890,
      lowestCarriers: 'IndiGo',
      routeIndex: 94.0,
      dailyFlights: 36,
      frequency: 'Every 45 mins',
      volatilityPoints: [
        { day: '13 Oct', fare: 2500 },
        { day: '14 Oct', fare: 2420 },
        { day: '15 Oct', fare: 2480 },
        { day: '16 Oct', fare: 2390 },
        { day: '17 Oct', fare: 2410 },
        { day: '18 Oct', fare: 2460 },
        { day: '19 Oct', fare: 2450 },
      ],
      airlineShares: [
        { name: 'IndiGo', percent: 64, flights: '23 daily', color: 'bg-blue-600' },
        { name: 'Air India', percent: 36, flights: '13 daily', color: 'bg-red-500' },
      ],
    },
  };

  const currentData = routeMetrics[selectedRoute] || routeMetrics['DEL-BOM'];

  // Calculate SVG curve coordinates for 7-day volatility curve
  const points = currentData.volatilityPoints;
  const minF = Math.min(...points.map((p: any) => p.fare)) - 100;
  const maxF = Math.max(...points.map((p: any) => p.fare)) + 100;
  const range = maxF - minF || 1;

  const width = 580;
  const height = 180;
  const padX = 40;
  const padY = 30;

  const svgCoords = points.map((p: any, idx: number) => {
    const x = padX + (idx / (points.length - 1)) * (width - 2 * padX);
    const y = height - padY - ((p.fare - minF) / range) * (height - 2 * padY);
    return { x, y, ...p };
  });

  const pathD = svgCoords.reduce((acc: string, pt: any, idx: number) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Route Analysis & Corridor Trends</span>
        </span>
      </div>

      {/* Header with Corridor Selector */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Route Analysis: {currentData.title}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              Corridor Analytics
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time supply, demand dynamics, carrier pricing power, and departure slot breakdown.
          </p>
        </div>

        {/* Corridor Dropdown */}
        <div className="relative shrink-0">
          <select
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            className="appearance-none bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 pr-10 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-all cursor-pointer shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {routes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Average Fare */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Average Fare</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ {currentData.avgFare.toLocaleString('en-IN')}
          </p>
          <div className="flex items-center gap-1 mt-1 text-[11px] font-medium text-blue-600">
            <TrendingUp className="w-3 h-3" />
            <span>2.4% vs last week</span>
          </div>
        </div>

        {/* Stat 2: Lowest Fare Available */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Lowest Fare Available</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ {currentData.lowestFare.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-slate-500 mt-1 truncate">
            {currentData.lowestCarriers}
          </p>
        </div>

        {/* Stat 3: Route Index */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Route Index</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            {currentData.routeIndex}
          </p>
          <p className="text-xs font-semibold text-blue-600 mt-1">
            High Frequency
          </p>
        </div>

        {/* Stat 4: Daily Non-Stop Flights */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Daily Non-Stop Flights</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            {currentData.dailyFlights}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {currentData.frequency}
          </p>
        </div>
      </div>

      {/* 2 Side-by-side Analytical Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Card: 7-Day Fare Volatility Curve */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              7-Day Fare Volatility Curve ({currentData.title})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Mean fare across all scheduled non-stop passenger services
            </p>
          </div>

          {/* Curve Visualization */}
          <div className="mt-6 w-full overflow-hidden">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 overflow-visible">
              <defs>
                <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Area under curve */}
              <path
                d={`${pathD} L ${svgCoords[svgCoords.length - 1].x} ${height - padY} L ${svgCoords[0].x} ${height - padY} Z`}
                fill="url(#curveGradient)"
              />

              {/* Connecting line */}
              <path d={pathD} fill="none" stroke="#2563EB" strokeWidth="2.5" />

              {/* Points and labels */}
              {svgCoords.map((pt: any, i: number) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="4" fill="#2563EB" stroke="#ffffff" strokeWidth="2" />
                  <text
                    x={pt.x}
                    y={pt.y - 10}
                    textAnchor="middle"
                    className="text-[11px] font-mono font-bold fill-slate-800"
                  >
                    ₹{pt.fare}
                  </text>
                  <text
                    x={pt.x}
                    y={height - 8}
                    textAnchor="middle"
                    className="text-[10px] font-medium fill-slate-400"
                  >
                    {pt.day}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Right Card: Airline Capacity Share */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Airline Capacity Share
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Scheduled non-stop departure seats distribution across verified carriers
            </p>
          </div>

          <div className="space-y-4 my-auto pt-4">
            {currentData.airlineShares.map((airline: any) => (
              <div key={airline.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{airline.name}</span>
                  <span className="text-slate-500 font-mono text-[11px]">
                    <span className="font-bold text-slate-800">{airline.percent}%</span> share ({airline.flights})
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${airline.color} rounded-full transition-all duration-500`}
                    style={{ width: `${airline.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>Source: DGCA Winter Schedule 2026</span>
            <span className="text-blue-600 font-medium">Updated 12:20 pm</span>
          </div>
        </div>
      </div>
    </div>
  );
};
