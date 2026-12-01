import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Calendar,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
  AreaChart,
} from 'recharts';
import { AIRPORTS } from '../data/mockData';
import { api } from '../services/api';
import { PricePredictionResult } from '../types';

export const PricePredictionPage: React.FC = () => {
  const [origin, setOrigin] = useState('HYD');
  const [destination, setDestination] = useState('DEL');
  const [travelDate, setTravelDate] = useState('2026-11-25');
  const [prediction, setPrediction] = useState<PricePredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPrediction = async () => {
    if (origin === destination) {
      setError('Origin and destination cannot be identical.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await api.getPrediction({ origin, destination, travelDate });
      setPrediction(res);
    } catch (err: any) {
      setError(err.message || 'Failed to calculate price forecast.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrediction();
  }, [origin, destination, travelDate]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
          <Sparkles className="w-4 h-4" />
          <span>Machine Learning Forecasting</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          AI-Powered Airfare Price Prediction
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Time-series forecasting, volatility bands, and statistical recommendations on when to book
        </p>
      </div>

      {/* Corridor & Date Selector */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchPrediction();
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Origin Airport
            </label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#1677D2]"
            >
              {AIRPORTS.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.city} ({a.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Destination Airport
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#1677D2]"
            >
              {AIRPORTS.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.city} ({a.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Anticipated Travel Date
            </label>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#1677D2]"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 px-4 bg-[#071A33] hover:bg-[#1677D2] text-white font-bold text-xs sm:text-sm rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>{loading ? 'Simulating ML Model...' : 'Forecast Fares'}</span>
            </button>
          </div>
        </form>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs sm:text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {prediction && (
        <div className="space-y-6">
          {/* Recommendation Banner */}
          <div
            className={`p-6 rounded-2xl border shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
              prediction.recommendation === 'BUY_NOW'
                ? 'bg-emerald-50/70 border-emerald-200'
                : prediction.recommendation === 'WAIT_FEW_DAYS'
                ? 'bg-sky-50/70 border-sky-200'
                : 'bg-amber-50/70 border-amber-200'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    prediction.recommendation === 'BUY_NOW'
                      ? 'bg-emerald-600 text-white'
                      : prediction.recommendation === 'WAIT_FEW_DAYS'
                      ? 'bg-[#1677D2] text-white'
                      : 'bg-amber-600 text-white'
                  }`}
                >
                  {prediction.recommendation.replace(/_/g, ' ')}
                </span>
                <span className="text-xs font-bold text-slate-700">
                  Model Confidence: {prediction.confidenceScore}%
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 mt-2">
                {prediction.recommendation === 'BUY_NOW'
                  ? 'Fares Expected to Surge — Buy Now'
                  : prediction.recommendation === 'WAIT_FEW_DAYS'
                  ? 'Prices Trending Stable — Window to Wait'
                  : 'High Surge Warning — Peak Walk-up Territory'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 max-w-2xl leading-relaxed">
                {prediction.recommendationReason}
              </p>
            </div>

            <div className="text-right shrink-0">
              <div className="text-xs text-slate-500">Current Observed Fare</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#071A33] font-mono tabular-nums">
                ₹{prediction.currentObservedFare.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Uncertainty margin: ±₹{prediction.uncertaintyRange}
              </div>
            </div>
          </div>

          {/* KPI Triad */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Forecasted Floor (Lowest)
              </div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-700 font-mono tabular-nums">
                ₹{prediction.predictedLowestFare.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Target booking floor for this travel window
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Forecasted Peak (Highest)
              </div>
              <div className="mt-1 text-2xl font-extrabold text-amber-700 font-mono tabular-nums">
                ₹{prediction.predictedPeakFare.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Estimated last-minute walkup price ceiling
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Optimal Booking Advance
              </div>
              <div className="mt-1 text-2xl font-extrabold text-[#071A33] font-mono tabular-nums">
                {prediction.optimalBookingDaysAdvance} Days
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Corridor historical minimum tariff window
              </div>
            </div>
          </div>

          {/* 14-Day Trajectory Area Chart */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                14-Day Price Trajectory & Confidence Uncertainty Band
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Predicted tariff evolution over time leading toward departure date
              </p>
            </div>

            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={prediction.priceTrajectory} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    stroke="#CBD5E1"
                    tickFormatter={(d) => d.slice(5)}
                  />
                  <YAxis
                    domain={['dataMin - 300', 'dataMax + 400']}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickFormatter={(v) => `₹${v}`}
                    stroke="#CBD5E1"
                  />
                  <Tooltip
                    formatter={(val: any, name: any) => [`₹${val}`, name === 'expectedFare' ? 'Expected Tariff' : name]}
                    contentStyle={{ fontSize: 12, borderRadius: 8 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="upperBand"
                    name="Upper Bound (+1σ)"
                    stroke="none"
                    fill="#E0F2FE"
                  />
                  <Area
                    type="monotone"
                    dataKey="lowerBand"
                    name="Lower Bound (-1σ)"
                    stroke="none"
                    fill="#FFFFFF"
                  />
                  <Line
                    type="monotone"
                    dataKey="expectedFare"
                    name="expectedFare"
                    stroke="#1677D2"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#1677D2' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Model Card & Transparency Disclosures */}
          <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Model Architecture & Data Transparency</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div>
                <span className="text-slate-400">Model Pipeline:</span>{' '}
                <span className="font-semibold text-slate-700">{prediction.modelType}</span>
              </div>
              <div>
                <span className="text-slate-400">Last Model Retrain:</span>{' '}
                <span className="font-semibold text-slate-700">{prediction.lastRetrained}</span>
              </div>
              <div>
                <span className="text-slate-400">Data Feed Origin:</span>{' '}
                <span className="font-semibold text-slate-700">DGCA Tariff Gazette & Corridor GDS</span>
              </div>
            </div>
            <p className="pt-2 text-[11px] text-slate-400 border-t border-slate-200">
              *Predictions represent statistical estimates derived from historical booking curves and passenger load factors. Dynamic airline yield management algorithms may alter actual bookable tariffs based on unforeseen demand surges.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
