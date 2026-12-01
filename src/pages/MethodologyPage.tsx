import React from 'react';
import { BookOpen, ShieldCheck, CheckCircle2, Layers, HelpCircle, FileText } from 'lucide-react';

export const MethodologyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
          <BookOpen className="w-4 h-4" />
          <span>Statistical Governance</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          National Airfare Price Index Methodology
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Mathematical formulation, DGCA weighting parameters, and outlier handling protocols
        </p>
      </div>

      {/* Laspeyres Formula Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          1. The Laspeyres Price Index (LPI) Formulation
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          The National Airfare Index adopts the internationally recognized <strong>Laspeyres price index formula</strong>, which evaluates the price change of a fixed base-period basket of flight corridors over time:
        </p>

        <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 text-center my-4">
          <div className="text-lg sm:text-2xl font-bold font-mono text-[#071A33]">
            LPI = [ Σ(Pt × Q0) / Σ(P0 × Q0) ] × 100
          </div>
          <div className="text-xs text-slate-500 mt-2">
            Base Period: Q1 2024 = 100.00
          </div>
        </div>

        <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
          <div>
            <strong>$P_t$ (Current Period Airfare):</strong> Average verified tariff observed on corridor $i$ in period $t$, including base fare and passenger service fees.
          </div>
          <div>
            <strong>$P_0$ (Base Period Airfare):</strong> Benchmark average tariff observed on corridor $i$ during the baseline reference window (January – March 2024).
          </div>
          <div>
            <strong>$Q_0$ (Base Period Quantity Weight):</strong> Passenger traffic volume weight (measured in revenue passenger seat-kilometers) derived from DGCA annual civil aviation gazettes.
          </div>
        </div>
      </div>

      {/* Weighting & DGCA Corridor Basket */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          2. Corridor Basket & Passenger Traffic Weighting
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Simple arithmetic averages produce misleading results because minor regional routes would distort national air travel inflation. AeroPulse applies DGCA-derived weights:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-800">Delhi – Mumbai (DEL-BOM):</span>{' '}
            <span className="text-[#1677D2] font-mono font-bold">16.5% Weight</span>
            <p className="text-[11px] text-slate-500 mt-0.5">India’s highest density commercial passenger trunk route.</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-800">Delhi – Bengaluru (DEL-BLR):</span>{' '}
            <span className="text-[#1677D2] font-mono font-bold">12.8% Weight</span>
            <p className="text-[11px] text-slate-500 mt-0.5">High-volume corporate technology corridor.</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-800">Hyderabad – Delhi (HYD-DEL):</span>{' '}
            <span className="text-[#1677D2] font-mono font-bold">9.4% Weight</span>
            <p className="text-[11px] text-slate-500 mt-0.5">Strategic north-south transit corridor connecting RGIA.</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-800">Mumbai – Goa (BOM-GOI):</span>{' '}
            <span className="text-[#1677D2] font-mono font-bold">5.5% Weight</span>
            <p className="text-[11px] text-slate-500 mt-0.5">High leisure volume with significant seasonal volatility.</p>
          </div>
        </div>
      </div>

      {/* Outlier and Missing Data Protocols */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          3. Outlier Trimming & Data Integrity
        </h2>
        <ul className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed list-disc pl-5">
          <li>
            <strong>Promotional Flash-Sale Trimming:</strong> Deep discount fares representing less than 2% of total seat inventory on a given departure are filtered to avoid downward artificial distortion.
          </li>
          <li>
            <strong>Day-of-Travel Surge Smoothing:</strong> Extreme last-minute walk-up tickets exceeding 3.0× the route standard deviation are categorized into emergency peak volatility indicators rather than shifting the baseline Laspeyres basket.
          </li>
          <li>
            <strong>Missing Flight Normalization:</strong> If a scheduled flight is canceled or unavailable on a given date, the algorithm applies the corridor's last verified median price to maintain continuous time-series parity.
          </li>
        </ul>
      </div>
    </div>
  );
};
