import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Info,
  Calendar,
  Layers,
  HelpCircle,
  FileText,
  BarChart2,
  Download,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { api } from '../services/api';
import { AirfareIndexPoint, RouteIndexWeight } from '../types';

export const AirfareIndexPage: React.FC = () => {
  const [indexData, setIndexData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeSeries, setActiveSeries] = useState<'all' | 'national' | 'metro' | 'tier2'>('all');
  const [methodologyModalOpen, setMethodologyModalOpen] = useState(false);

  useEffect(() => {
    async function loadIndex() {
      try {
        const res = await api.getAirfareIndex();
        setIndexData(res);
      } catch (err) {
        console.error('Error loading airfare index:', err);
      } finally {
        setLoading(false);
      }
    }
    loadIndex();
  }, []);

  if (loading || !indexData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500">
        <div className="w-8 h-8 border-2 border-[#1677D2] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm">Calculating National Laspeyres Airfare Index...</p>
      </div>
    );
  }

  const {
    currentLaspeyresIndex,
    currentAverageFare,
    minimumObservedFare,
    maximumObservedFare,
    dailyChangePercent,
    weeklyChangePercent,
    monthlyChangePercent,
    yearlyChangePercent,
    historicalSeries,
    routeWeights,
    methodology,
  } = indexData;

  // Custom Recharts Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-xl border border-slate-200 text-xs">
          <div className="font-bold text-slate-800 border-b border-slate-100 pb-1 mb-1.5">{label}</div>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-4 py-0.5">
              <span style={{ color: entry.color }} className="font-medium">
                {entry.name}:
              </span>
              <span className="font-bold text-slate-900 font-mono tabular-nums">
                {entry.value} {entry.name.includes('Fare') ? '₹' : 'pts'}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Methodology Quick CTA */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
            <BarChart2 className="w-4 h-4" />
            <span>Official DGCA Basket Computation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            National Airfare Price Index
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Transparent Laspeyres statistical index tracking weighted airfare movement across India
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMethodologyModalOpen(true)}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Info className="w-4 h-4 text-[#1677D2]" />
            <span>Laspeyres Formula & Weights</span>
          </button>
        </div>
      </div>

      {/* KPI Headline Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Current Index */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Current Index (LPI)
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-[#071A33] font-mono tabular-nums">
              {currentLaspeyresIndex}
            </span>
            <span className="text-xs font-semibold text-red-600 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              +{yearlyChangePercent}% YoY
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Base: Q1 2024 = 100.0
          </div>
        </div>

        {/* Card 2: Average Airfare */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            National Average Fare
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
              ₹{currentAverageFare.toLocaleString()}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Weighted across trunk routes
          </div>
        </div>

        {/* Card 3: Lowest Observed */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Minimum Observed
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-emerald-700 font-mono tabular-nums">
              ₹{minimumObservedFare.toLocaleString()}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            BLR-MAA Off-peak Eco
          </div>
        </div>

        {/* Card 4: Maximum Observed */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Peak Walk-up Fare
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-700 font-mono tabular-nums">
              ₹{maximumObservedFare.toLocaleString()}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Day-of-travel emergency peak
          </div>
        </div>

        {/* Card 5: Movement Velocities */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Price Movement Rates
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center font-mono text-xs">
            <div>
              <div className="text-[10px] text-slate-400 font-sans">Daily</div>
              <div className="font-bold text-slate-800">+{dailyChangePercent}%</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-sans">Weekly</div>
              <div className="font-bold text-slate-800">+{weeklyChangePercent}%</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-sans">Monthly</div>
              <div className="font-bold text-red-600">+{monthlyChangePercent}%</div>
            </div>
          </div>
          <div className="text-[10px] text-slate-500 mt-1 text-center font-sans">
            Holiday Season Upward Pressure
          </div>
        </div>
      </div>

      {/* Main Historical 12-Month Index Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Historical National Airfare Index (12-Month Trend)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Tracks price trajectory across India's National Airfare Index, Metro Trunk Corridors, and Tier-2 Routes
            </p>
          </div>

          {/* Series filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
            {[
              { id: 'all', label: 'All Indices' },
              { id: 'national', label: 'National' },
              { id: 'metro', label: 'Metro' },
              { id: 'tier2', label: 'Tier-2' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveSeries(t.id as any)}
                className={`px-3 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                  activeSeries === t.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={historicalSeries} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} stroke="#CBD5E1" />
              <YAxis
                domain={[100, 140]}
                tick={{ fontSize: 11, fill: '#64748B' }}
                stroke="#CBD5E1"
                tickFormatter={(v) => `${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />

              {(activeSeries === 'all' || activeSeries === 'national') && (
                <Line
                  type="monotone"
                  dataKey="nationalIndex"
                  name="National Airfare Index"
                  stroke="#1677D2"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#1677D2' }}
                  activeDot={{ r: 6 }}
                />
              )}
              {(activeSeries === 'all' || activeSeries === 'metro') && (
                <Line
                  type="monotone"
                  dataKey="metroCorridorsIndex"
                  name="Metro Trunk Corridors"
                  stroke="#071A33"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={{ r: 2.5 }}
                />
              )}
              {(activeSeries === 'all' || activeSeries === 'tier2') && (
                <Line
                  type="monotone"
                  dataKey="tier2CorridorsIndex"
                  name="Tier-2 Regional Corridors"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ r: 2.5 }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Corridor-Level Laspeyres Breakdown Table & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Route Index Weights Table */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Corridor Laspeyres Breakdown & DGCA Weights
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Base period tariffs ($P_0$), current observed tariffs ($P_t$), and traffic weight ($Q_0$)
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Corridor</th>
                  <th className="py-2.5 px-3 text-right">Base P₀</th>
                  <th className="py-2.5 px-3 text-right">Current Pₜ</th>
                  <th className="py-2.5 px-3 text-right">DGCA Weight Q₀</th>
                  <th className="py-2.5 px-3 text-right">Index (LPI)</th>
                  <th className="py-2.5 px-3 text-right">Volatility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {routeWeights.map((r: RouteIndexWeight) => (
                  <tr key={r.route} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-sans font-bold text-slate-900">{r.route}</td>
                    <td className="py-3 px-3 text-right text-slate-600">₹{r.basePriceP0}</td>
                    <td className="py-3 px-3 text-right font-semibold text-slate-900">₹{r.currentPricePt}</td>
                    <td className="py-3 px-3 text-right text-slate-600">{r.weightQ0}%</td>
                    <td className="py-3 px-3 text-right font-bold text-[#1677D2]">{r.laspeyresIndex}</td>
                    <td className="py-3 px-3 text-right text-slate-600 font-sans">
                      <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        {r.volatilityIndex}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Laspeyres Bar Comparison */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Route Index Comparison
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Corridors showing highest price appreciation over Q1 2024
            </p>
          </div>

          <div className="h-80 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={routeWeights}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                <XAxis type="number" domain={[100, 140]} tick={{ fontSize: 10 }} />
                <YAxis dataKey="route" type="category" tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value: any) => [`${value} pts`, 'Laspeyres Index']}
                  contentStyle={{ fontSize: 12, borderRadius: 8 }}
                />
                <Bar dataKey="laspeyresIndex" name="Laspeyres Index" fill="#1677D2" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Methodology Drawer / Modal */}
      {methodologyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto border border-slate-200">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1677D2]">
                  Mathematical Specification
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  National Airfare Index Methodology
                </h3>
              </div>
              <button
                onClick={() => setMethodologyModalOpen(false)}
                className="text-slate-400 hover:text-slate-800 p-1 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Formula Box */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Laspeyres Formula
              </div>
              <div className="text-center py-2 text-base sm:text-lg font-mono font-bold text-[#071A33]">
                LPI = [ Σ(Pt × Q0) / Σ(P0 × Q0) ] × 100
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Where <strong>Pt</strong> is the observed airfare in the current period, <strong>P0</strong> is the base-period airfare (Q1 2024), and <strong>Q0</strong> is the base-period passenger seat-kilometer weight derived from official DGCA reports.
              </p>
            </div>

            <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
              <h4 className="text-sm font-bold text-slate-900">Key Principles of the Index:</h4>
              <ul className="space-y-2.5 list-disc pl-5">
                <li>
                  <strong>Base Period Normalization:</strong> Q1 2024 is fixed as the base benchmark with index value 100.0.
                </li>
                <li>
                  <strong>DGCA Corridor Weighting:</strong> Rather than simple unweighted averages, routes are weighted proportionally to their passenger seat-kilometer volume (e.g. DEL-BOM holds 16.5% national weight, HYD-DEL holds 9.4%).
                </li>
                <li>
                  <strong>Outlier Trimming:</strong> Extreme promotional flash-sale fares (&lt; 2% aircraft inventory) and irregular last-hour walkup surge anomalies are smoothed using Interquartile Range (IQR) bounds.
                </li>
                <li>
                  <strong>Transparency:</strong> No arbitrary scoring; all parameters match publicly published airline schedules and DGCA regulatory gazettes.
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setMethodologyModalOpen(false)}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#071A33] hover:bg-[#1677D2] rounded-lg transition-colors cursor-pointer"
              >
                Close Documentation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
