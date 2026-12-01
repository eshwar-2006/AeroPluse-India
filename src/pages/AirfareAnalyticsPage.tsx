import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Calendar,
  Clock,
  Compass,
  ArrowRight,
  ShieldAlert,
  BarChart3,
  Percent,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  Cell,
} from 'recharts';
import { api } from '../services/api';

export const AirfareAnalyticsPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await api.getAirfareAnalytics();
        setAnalytics(res);
      } catch (err) {
        console.error('Error fetching analytics:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading || !analytics) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500">
        <div className="w-8 h-8 border-2 border-[#1677D2] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm">Compiling advanced airfare intelligence & surge patterns...</p>
      </div>
    );
  }

  const {
    advanceBookingCurve,
    weekdayVsWeekendVariance,
    airlinePricingBehavior,
    surgeAlerts,
  } = analytics;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
          <BarChart3 className="w-4 h-4" />
          <span>Aviation Yield Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Advanced Airfare Intelligence & Pricing Behaviour
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Empirical data analytics on advance booking curves, weekday differentials, and surge anomalies
        </p>
      </div>

      {/* Surge & Anomaly Detection Alert Banners */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Active Price Surge & Anomaly Alerts</span>
          </h3>
          <span className="text-[11px] text-slate-400">Algorithmic Anomaly Detection</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {surgeAlerts.map((surge: any, idx: number) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-xl border border-amber-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 font-mono">
                    {surge.corridor}
                  </span>
                  <span className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded">
                    {surge.surgeLevel}
                  </span>
                </div>
                <div className="text-xs text-slate-700 font-semibold mt-2">
                  {surge.reason}
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                <span className="font-medium text-slate-700">Recommendation:</span> {surge.recommendation}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Advance Booking Curve + Weekday Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Advance Booking Curve */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Advance Booking Window Curve (Price vs Days Out)
              </h3>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Sweet Spot: 21–35 Days
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Tariff multiplier observed relative to days remaining until departure date
            </p>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={advanceBookingCurve} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis
                  dataKey="daysAdvance"
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  tickFormatter={(v) => `${v}d out`}
                  stroke="#CBD5E1"
                />
                <YAxis
                  dataKey="avgFare"
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  tickFormatter={(v) => `₹${v}`}
                  stroke="#CBD5E1"
                />
                <Tooltip
                  formatter={(val: any) => [`₹${val}`, 'Average Fare']}
                  labelFormatter={(lbl) => `${lbl} Days Before Departure`}
                  contentStyle={{ fontSize: 12, borderRadius: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="avgFare"
                  name="Observed Tariff"
                  stroke="#0284C7"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#0284C7' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Key Insight Box */}
          <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-xl text-xs text-slate-700 space-y-1">
            <div className="font-bold text-[#1677D2] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Statistical Booking Window Rule</span>
            </div>
            <p className="leading-relaxed">
              Booking <strong>21 to 35 days in advance</strong> consistently yields optimal price efficiency (~18% below last-week prices). Flights booked within 7 days suffer an average <strong>+52% dynamic yield markup</strong>.
            </p>
          </div>
        </div>

        {/* Weekday vs Weekend Variance */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Weekday vs Weekend Fare Gap
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Day-of-week average domestic ticket prices across India
            </p>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekdayVsWeekendVariance} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={(d) => d.slice(0, 3)} stroke="#CBD5E1" />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} domain={[4500, 7000]} tickFormatter={(v) => `₹${v}`} stroke="#CBD5E1" />
                <Tooltip
                  formatter={(val: any) => [`₹${val}`, 'Average Fare']}
                  contentStyle={{ fontSize: 12, borderRadius: 8 }}
                />
                <Bar dataKey="avgFare" name="Avg Fare" radius={[4, 4, 0, 0]}>
                  {weekdayVsWeekendVariance.map((entry: any, index: number) => {
                    const isCheapest = entry.day === 'Tuesday' || entry.day === 'Wednesday';
                    const isPeak = entry.day === 'Friday' || entry.day === 'Sunday';
                    const color = isCheapest ? '#10B981' : isPeak ? '#EF4444' : '#1677D2';
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              Cheapest (Tue / Wed)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
              Peak Surge (Fri / Sun)
            </span>
          </div>
        </div>
      </div>

      {/* Airline Pricing Behaviour Matrix */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Airline Dynamic Pricing Behavior Matrix
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Empirical comparative analysis of revenue management strategies across Indian carriers
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="py-2.5 px-3">Airline & Code</th>
                <th className="py-2.5 px-3">Domestic Market Share</th>
                <th className="py-2.5 px-3">Dynamic Pricing Aggressiveness</th>
                <th className="py-2.5 px-3">Avg Last-Minute Markup</th>
                <th className="py-2.5 px-3">Schedule Reliability Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {airlinePricingBehavior.map((air: any) => (
                <tr key={air.airline} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 font-bold text-slate-900">{air.airline}</td>
                  <td className="py-3 px-3 font-mono tabular-nums text-slate-700">{air.marketShare}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                        air.dynamicAggressiveness.includes('Very High')
                          ? 'bg-red-50 text-red-700'
                          : air.dynamicAggressiveness.includes('Moderate')
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {air.dynamicAggressiveness}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono tabular-nums font-bold text-slate-800">
                    {air.lastMinuteMarkup}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1677D2] rounded-full"
                          style={{ width: `${air.reliabilityScore}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-700">
                        {air.reliabilityScore}%
                      </span>
                    </div>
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
