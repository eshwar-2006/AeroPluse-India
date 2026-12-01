import React from 'react';
import {
  ArrowLeft,
  Award,
  Layers,
  Scale,
  BarChart3,
  ShieldCheck,
  CheckCircle,
  FileCode,
  Download,
} from 'lucide-react';
import { ROUTE_INDEX_WEIGHTS } from '../data/mockData';

interface VerifiedRAFIPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const VerifiedRAFIPage: React.FC<VerifiedRAFIPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Verified RAFI (Real-Time Airfare Price Index)</span>
        </span>
      </div>

      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200 mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>DGCA Compliant Methodology • Version 3.4</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Verified Real-Time Airfare Price Index (RAFI)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-4xl leading-relaxed">
          The Verified RAFI is India's statistical benchmark for domestic passenger aviation tariffs. Calculated across 4,890+ scheduled flights daily, RAFI weights base fares, fuel surcharges, and capacity seat factors across Metro Trunk, Regional Tier-2, and Remote UDAN corridors.
        </p>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: RAFI Score */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Current RAFI Score
            </span>
            <Award className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            96.62
          </p>
          <p className="text-xs font-medium text-emerald-600 mt-1">
            0.5% below 100-baseline
          </p>
        </div>

        {/* Card 2: Trunk Route Weight */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Trunk Route Weight
            </span>
            <Layers className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            62.0%
          </p>
          <p className="text-xs text-slate-500 mt-1 truncate">
            DEL, BOM, BLR, HYD, MAA, CCU
          </p>
        </div>

        {/* Card 3: Confidence Level */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Confidence Level
            </span>
            <Scale className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            99.8%
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Interquartile trimmed mean filter
          </p>
        </div>

        {/* Card 4: Sample Size */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Sample Size
            </span>
            <BarChart3 className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            248,566
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Verified fare points indexed
          </p>
        </div>
      </div>

      {/* Mathematical Index Formula */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Mathematical Index Formula
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Standardized Paasche-Laspeyres hybrid consumer index adjusted for dynamic airline bucket allocations.
          </p>
        </div>

        {/* Code / Formula container */}
        <div className="bg-[#0B1528] rounded-xl p-5 font-mono text-xs sm:text-sm text-sky-300 border border-slate-800 shadow-inner overflow-x-auto leading-relaxed">
          <div className="text-emerald-400 font-bold mb-2">
            RAFI(t) = 100 * [ &Sigma; ( W_r * P_r,t ) ] / [ &Sigma; ( W_r * P_r,0 ) ]
          </div>
          <div className="text-slate-400 text-xs space-y-1">
            <p>Where: <span className="text-amber-300">W_r</span> = DGCA Route Passenger Volume Weight (2025-2026)</p>
            <p>       <span className="text-amber-300">P_r,t</span> = 10% Trimmed Harmonic Mean Fare for route r on day t</p>
            <p>       <span className="text-amber-300">P_r,0</span> = Baseline Domestic Reference Fare (&8377; 5,270.00)</p>
          </div>
        </div>
      </div>

      {/* Trunk Corridors Weight Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Corridor Weightings & Reference Fares
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Official DGCA volume weights applied to compute the daily composite RAFI
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Verified v3.4
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">CORRIDOR</th>
                <th className="py-3 px-4">VOLUME WEIGHT (W_r)</th>
                <th className="py-3 px-4">BASE FARE (P_0)</th>
                <th className="py-3 px-4">CURRENT FARE (P_t)</th>
                <th className="py-3 px-4">CORRIDOR INDEX</th>
                <th className="py-3 px-4">CATEGORY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ROUTE_INDEX_WEIGHTS.map((route) => (
                <tr key={route.route} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-semibold text-slate-900 font-mono">
                    {route.route}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {route.weightQ0.toFixed(1)}%
                  </td>
                  <td className="py-3 px-4 font-mono">
                    ₹ {route.basePriceP0.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 font-mono font-semibold text-slate-900">
                    ₹ {route.currentPricePt.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-blue-600">
                    {route.laspeyresIndex.toFixed(1)}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        route.trafficVolumeCategory === 'Trunk'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {route.trafficVolumeCategory}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
