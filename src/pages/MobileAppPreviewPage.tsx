import React, { useState } from 'react';
import {
  Smartphone,
  Monitor,
  Plane,
  Activity,
  Search,
  Bell,
  Menu,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Wifi,
  Battery,
  ShieldCheck,
} from 'lucide-react';

interface MobileAppPreviewPageProps {
  onSwitchToDesktop?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const MobileAppPreviewPage: React.FC<MobileAppPreviewPageProps> = ({
  onSwitchToDesktop,
  onNavigateTab,
}) => {
  const [mobileTab, setMobileTab] = useState<'home' | 'index' | 'search' | 'alerts'>('home');
  const [fromAirport, setFromAirport] = useState('DEL');
  const [toAirport, setToAirport] = useState('BOM');

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      {/* Top Header Controls */}
      <div className="w-full flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Mobile App Simulator
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time preview of the AeroPulse India native smartphone application.
          </p>
        </div>

        <button
          onClick={onSwitchToDesktop}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-800 shadow-2xs transition-all cursor-pointer"
        >
          <Monitor className="w-4 h-4 text-blue-600" />
          <span>Desktop View</span>
        </button>
      </div>

      {/* Realistic Smartphone Chassis Frame */}
      <div className="relative w-full max-w-[390px] h-[780px] bg-slate-950 rounded-[50px] p-3 shadow-2xl border-4 border-slate-800 ring-1 ring-slate-900/50 flex flex-col my-4">
        {/* Phone Glass Inner Container */}
        <div className="relative w-full h-full bg-[#F5F8FC] rounded-[40px] overflow-hidden flex flex-col shadow-inner">
          {/* Status Bar */}
          <div className="pt-3 px-6 pb-2 flex items-center justify-between text-slate-900 text-[11px] font-bold select-none shrink-0 bg-white/70 backdrop-blur-md">
            <span>9:41</span>
            {/* Dynamic Island Notch */}
            <div className="w-24 h-4 bg-black rounded-full mx-auto"></div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px]">5G</span>
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5 fill-current" />
            </div>
          </div>

          {/* Mobile Screen Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none">
            {/* App Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-white rounded-lg p-1 shadow-sm border border-slate-100 flex items-center justify-center">
                  <img
                    src="/assets/aistudio/image_89e5813e.png"
                    alt="AeroPulse India"
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-slate-900 leading-none">
                    AeroPulse India
                  </h2>
                  <span className="text-[9px] text-slate-400">Your Journey. Smarter. Every Mile.</span>
                </div>
              </div>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                LIVE
              </span>
            </div>

            {/* Composite Airfare Index Hero Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl p-4 shadow-md shadow-blue-500/20">
              <span className="text-[10px] uppercase font-bold tracking-wider text-blue-200">
                Composite Airfare Index
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-extrabold font-mono tracking-tight">
                  104.27
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" />
                  1.6%
                </span>
              </div>
              <span className="block text-[10px] text-blue-200 mt-2">
                Updated 12:23 pm • 4,892 flights indexed
              </span>
            </div>

            {/* 4 Mini Stat Cards (2x2 Grid) */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-400 font-medium block">Avg Fare</span>
                <span className="text-base font-bold text-slate-900 font-mono block mt-0.5">
                  ₹ 6,654
                </span>
                <span className="text-[10px] text-blue-600 font-semibold">1.2%</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-400 font-medium block">Lowest Fare</span>
                <span className="text-base font-bold text-slate-900 font-mono block mt-0.5">
                  ₹ 3,892
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold">20.3%</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-400 font-medium block">Flights Tracked</span>
                <span className="text-base font-bold text-slate-900 font-mono block mt-0.5">
                  4,892
                </span>
                <span className="text-[10px] text-slate-400">92 Airports</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-400 font-medium block">Data Points</span>
                <span className="text-base font-bold text-slate-900 font-mono block mt-0.5">
                  248,566
                </span>
                <span className="text-[10px] text-emerald-600">Live Sync</span>
              </div>
            </div>

            {/* Quick Flight Search Card */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-3">
              <span className="text-xs font-bold text-slate-900 block">
                Quick Flight Search
              </span>
              <div className="space-y-2">
                <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase w-10">FROM</span>
                  <span className="text-xs font-semibold text-slate-800">Delhi (DEL)</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase w-10">TO</span>
                  <span className="text-xs font-semibold text-slate-800">Mumbai (BOM)</span>
                </div>
              </div>
              <button
                onClick={() => onNavigateTab && onNavigateTab('search-flights')}
                className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-xs shadow-md shadow-blue-500/20 text-center"
              >
                Search Flights
              </button>
            </div>

            {/* Popular Routes */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                <span>Popular Routes</span>
                <button
                  onClick={() => onNavigateTab && onNavigateTab('route-analysis')}
                  className="text-[11px] text-blue-600 font-medium hover:underline"
                >
                  View All
                </button>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 hover:bg-slate-100">
                  <span className="font-semibold text-slate-800">DEL → BOM</span>
                  <span className="font-mono font-bold text-slate-900">₹ 4,250</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 hover:bg-slate-100">
                  <span className="font-semibold text-slate-800">HYD → DEL</span>
                  <span className="font-mono font-bold text-slate-900">₹ 4,799</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 hover:bg-slate-100">
                  <span className="font-semibold text-slate-800">BLR → MAA</span>
                  <span className="font-mono font-bold text-slate-900">₹ 2,499</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Bottom Navigation Bar */}
          <div className="bg-white border-t border-slate-200 px-6 py-2.5 flex items-center justify-between text-slate-400 shrink-0">
            <button
              onClick={() => setMobileTab('home')}
              className={`flex flex-col items-center gap-0.5 ${
                mobileTab === 'home' ? 'text-blue-600' : 'hover:text-slate-600'
              }`}
            >
              <Plane className="w-4 h-4" />
              <span className="text-[9px] font-semibold">Home</span>
            </button>
            <button
              onClick={() => setMobileTab('index')}
              className={`flex flex-col items-center gap-0.5 ${
                mobileTab === 'index' ? 'text-blue-600' : 'hover:text-slate-600'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span className="text-[9px] font-semibold">Index</span>
            </button>
            <button
              onClick={() => setMobileTab('search')}
              className={`flex flex-col items-center gap-0.5 ${
                mobileTab === 'search' ? 'text-blue-600' : 'hover:text-slate-600'
              }`}
            >
              <Search className="w-4 h-4" />
              <span className="text-[9px] font-semibold">Search</span>
            </button>
            <button
              onClick={() => setMobileTab('alerts')}
              className={`flex flex-col items-center gap-0.5 ${
                mobileTab === 'alerts' ? 'text-blue-600' : 'hover:text-slate-600'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span className="text-[9px] font-semibold">Alerts</span>
            </button>
          </div>

          {/* Home indicator bar */}
          <div className="pb-1.5 pt-1 bg-white flex justify-center">
            <div className="w-32 h-1 bg-slate-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
