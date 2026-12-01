import React, { useState } from 'react';
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Activity,
  CheckCircle2,
  ChevronRight,
  Plane,
  Clock,
  Sparkles,
  ArrowRight,
  Radio,
  Layers,
} from 'lucide-react';

interface TrendsInsightsPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
  onSearchRoute?: (origin: string, dest: string) => void;
}

export const TrendsInsightsPage: React.FC<TrendsInsightsPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
  onSearchRoute,
}) => {
  const [timeRange, setTimeRange] = useState<'7' | '30'>('7');

  const trendPoints7d = [
    { label: '13 Oct', val: 98.4 },
    { label: '14 Oct', val: 97.8 },
    { label: '15 Oct', val: 99.2 },
    { label: '16 Oct', val: 97.1 },
    { label: '17 Oct', val: 96.8 },
    { label: '18 Oct', val: 97.4 },
    { label: '06 Nov', val: 96.71 },
  ];

  const trendPoints30d = [
    { label: '05 Oct', val: 99.5 },
    { label: '10 Oct', val: 98.8 },
    { label: '15 Oct', val: 99.2 },
    { label: '20 Oct', val: 97.5 },
    { label: '25 Oct', val: 98.1 },
    { label: '30 Oct', val: 97.0 },
    { label: '06 Nov', val: 96.71 },
  ];

  const points = timeRange === '7' ? trendPoints7d : trendPoints30d;

  // Chart coordinate mapping
  const width = 580;
  const height = 180;
  const padX = 40;
  const padY = 30;
  const minVal = 94;
  const maxVal = 104;
  const valRange = maxVal - minVal;

  const svgCoords = points.map((p, idx) => {
    const x = padX + (idx / (points.length - 1)) * (width - 2 * padX);
    const y = height - padY - ((p.val - minVal) / valRange) * (height - 2 * padY);
    return { x, y, ...p };
  });

  const pathD = svgCoords.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  // 5 Top Airlines from image_5acf8488.png
  const topAirlines = [
    {
      code: '6E',
      name: 'IndiGo',
      bg: 'bg-[#001E6C]',
      avgFare: '₹ 4,798',
      trend: 'down',
      trendPercent: '1.4%',
    },
    {
      code: 'AI',
      name: 'Air India',
      bg: 'bg-[#D92B27]',
      avgFare: '₹ 5,888',
      trend: 'up',
      trendPercent: '2.1%',
    },
    {
      code: 'QP',
      name: 'Akasa Air',
      bg: 'bg-[#FF6F00]',
      avgFare: '₹ 4,688',
      trend: 'down',
      trendPercent: '3.8%',
    },
    {
      code: 'SG',
      name: 'SpiceJet',
      bg: 'bg-[#E51B24]',
      avgFare: '₹ 4,618',
      trend: 'up',
      trendPercent: '0.8%',
    },
    {
      code: 'IX',
      name: 'AI Express',
      bg: 'bg-[#FF5722]',
      avgFare: '₹ 4,728',
      trend: 'down',
      trendPercent: '1.9%',
    },
  ];

  // Latest Market Insights from image_5acf8488.png
  const latestInsights = [
    {
      id: 'insight-1',
      badge: 'Fare Drop',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-200',
      title: 'Mid-week fares soften on Delhi-Mumbai',
      body: 'Average ticket prices on DEL-BOM dropped by 12% for Tuesday and Wednesday departures.',
      timeAgo: '45 mins ago',
    },
    {
      id: 'insight-2',
      badge: 'Capacity',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-200',
      title: 'Early morning capacity added on BLR-DEL',
      body: 'IndiGo and Akasa Air launched 2 additional morning departures reducing early slot premiums.',
      timeAgo: '2 hours ago',
    },
    {
      id: 'insight-3',
      badge: 'Seasonal',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-200',
      title: 'Diwali festive surge moderating',
      body: 'Advance booking index shows stabilized fares on major holiday corridors including Goa and Kerala.',
      timeAgo: '5 hours ago',
    },
  ];

  // Popular Routes from image_5acf8488.png
  const popularRoutesList = [
    { from: 'DEL', to: 'BOM', fare: '₹ 4,008', trend: 'down', change: '4.2%' },
    { from: 'BOM', to: 'BLR', fare: '₹ 3,708', trend: 'down', change: '2.8%' },
    { from: 'DEL', to: 'BLR', fare: '₹ 4,458', trend: 'up', change: '1.1%' },
    { from: 'BOM', to: 'GOI', fare: '₹ 3,308', trend: 'down', change: '6.5%' },
    { from: 'DEL', to: 'CCU', fare: '₹ 4,758', trend: 'up', change: '0.5%' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <button
          onClick={onBackToDashboard || (() => window.history.back())}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </button>
        <span className="text-[11px] text-slate-400">
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Trends & Insights</span>
        </span>
      </div>

      {/* Main Grid: Left Trend & Insights, Right Sidebar (matching image_5acf8488.png) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (8 cols): Line Chart + Top Airlines by Average Fare + Latest Market Insights */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Trend Chart Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Airfare Index Trend
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  National composite price baseline across domestic corridors
                </p>
              </div>

              {/* Range Filters */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTimeRange('7')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    timeRange === '7'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  7 Days
                </button>
                <button
                  onClick={() => setTimeRange('30')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    timeRange === '30'
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  30 Days
                </button>
                <button
                  onClick={() => onNavigateTab && onNavigateTab('historical')}
                  className="text-xs text-blue-600 font-semibold hover:underline flex items-center ml-2 cursor-pointer"
                >
                  <span>View All</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* SVG Trend Chart */}
            <div className="mt-8 overflow-hidden">
              <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-48 overflow-visible">
                {/* Horizontal reference grid lines */}
                <line
                  x1={padX}
                  y1={height - padY - ((104 - minVal) / valRange) * (height - 2 * padY)}
                  x2={width - padX}
                  y2={height - padY - ((104 - minVal) / valRange) * (height - 2 * padY)}
                  stroke="#F1F5F9"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <line
                  x1={padX}
                  y1={height - padY - ((100 - minVal) / valRange) * (height - 2 * padY)}
                  x2={width - padX}
                  y2={height - padY - ((100 - minVal) / valRange) * (height - 2 * padY)}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <line
                  x1={padX}
                  y1={height - padY - ((96 - minVal) / valRange) * (height - 2 * padY)}
                  x2={width - padX}
                  y2={height - padY - ((96 - minVal) / valRange) * (height - 2 * padY)}
                  stroke="#F1F5F9"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Y-axis labels */}
                <text
                  x={padX - 8}
                  y={height - padY - ((104 - minVal) / valRange) * (height - 2 * padY) + 3}
                  textAnchor="end"
                  className="text-[10px] font-mono fill-slate-400"
                >
                  104
                </text>
                <text
                  x={padX - 8}
                  y={height - padY - ((100 - minVal) / valRange) * (height - 2 * padY) + 3}
                  textAnchor="end"
                  className="text-[10px] font-mono fill-slate-400"
                >
                  100
                </text>
                <text
                  x={padX - 8}
                  y={height - padY - ((96 - minVal) / valRange) * (height - 2 * padY) + 3}
                  textAnchor="end"
                  className="text-[10px] font-mono fill-slate-400"
                >
                  96
                </text>

                {/* Area Gradient under curve */}
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d={`${pathD} L ${width - padX} ${height - padY} L ${padX} ${height - padY} Z`}
                  fill="url(#areaGradient)"
                />

                {/* Connecting Trend Line */}
                <path d={pathD} fill="none" stroke="#2563EB" strokeWidth="3" />

                {/* Dots & Labels */}
                {svgCoords.map((pt, i) => (
                  <g key={i}>
                    <circle cx={pt.x} cy={pt.y} r="4" fill="#2563EB" stroke="#ffffff" strokeWidth="2" />
                    <text
                      x={pt.x}
                      y={height - 8}
                      textAnchor="middle"
                      className="text-[10px] font-medium fill-slate-400"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* 2. Top Airlines by Average Fare Card (exact layout from image_5acf8488.png) */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Top Airlines by Average Fare
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Calculated across scheduled flights in the past 24 hours
                </p>
              </div>
              <button
                onClick={() => onNavigateTab && onNavigateTab('airlines')}
                className="text-xs text-blue-600 font-semibold hover:underline flex items-center cursor-pointer"
              >
                <span>Directory</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 5 Airline Cards Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-4">
              {topAirlines.map((air) => (
                <div
                  key={air.code}
                  className="bg-slate-50/70 border border-slate-200/70 rounded-2xl p-3.5 space-y-2 hover:bg-white hover:shadow-xs transition-all cursor-pointer"
                  onClick={() => onNavigateTab && onNavigateTab('airlines')}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-md ${air.bg} text-white font-bold text-[10px] flex items-center justify-center shrink-0`}
                    >
                      {air.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-800 truncate">
                      {air.name}
                    </span>
                  </div>

                  <div>
                    <div className="text-base font-extrabold text-slate-900 font-mono tracking-tight tabular-nums">
                      {air.avgFare}
                    </div>
                    <div
                      className={`flex items-center gap-0.5 text-[11px] font-semibold mt-0.5 ${
                        air.trend === 'down' ? 'text-emerald-600' : 'text-red-500'
                      }`}
                    >
                      {air.trend === 'down' ? (
                        <>
                          <TrendingDown className="w-3 h-3" />
                          <span>{air.trendPercent}</span>
                        </>
                      ) : (
                        <>
                          <TrendingUp className="w-3 h-3" />
                          <span>{air.trendPercent}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Latest Market Insights (EXACT section from image_5acf8488.png) */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Latest Market Insights
            </h3>

            <div className="space-y-3">
              {latestInsights.map((insight) => (
                <div
                  key={insight.id}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-slate-200 hover:shadow-2xs transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        {insight.badge}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {insight.title}
                      </h4>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium whitespace-nowrap shrink-0">
                      {insight.timeAgo}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pl-0.5">
                    {insight.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar Column (4 cols): Live Data Status + Popular Routes (matching image_5acf8488.png) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Live Data Status Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                Live Data Status
              </h3>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                ACTIVE
              </span>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Last sync time:</span>
                <span className="font-mono font-bold text-slate-800">08:57:23 AM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Next scheduled run:</span>
                <span className="font-mono font-bold text-slate-800">08:57:53 AM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Active data sources:</span>
                <span className="font-mono font-bold text-emerald-600">12 / 12 Online</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Coverage:</span>
                <span className="font-semibold text-slate-800">92 Indian Airports</span>
              </div>
            </div>
          </div>

          {/* Popular Routes Card (matching image_5acf8488.png) */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                Popular Routes
              </h3>
              <span className="text-[11px] text-slate-400 font-medium">
                Lowest Today
              </span>
            </div>

            <div className="space-y-3">
              {popularRoutesList.map((route, idx) => (
                <div
                  key={idx}
                  onClick={() => onSearchRoute ? onSearchRoute(route.from, route.to) : (onNavigateTab && onNavigateTab('search-flights'))}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {route.from} &rarr; {route.to}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono text-slate-900">
                      {route.fare}
                    </span>
                    <span
                      className={`text-[11px] font-semibold flex items-center ${
                        route.trend === 'down' ? 'text-emerald-600' : 'text-red-500'
                      }`}
                    >
                      {route.trend === 'down' ? '▼' : '▲'} {route.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
