import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Calendar,
  CheckCircle,
  Database,
  BarChart3,
  TrendingUp,
} from 'lucide-react';

interface HistoricalDataPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const HistoricalDataPage: React.FC<HistoricalDataPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [activeRange, setActiveRange] = useState<'30' | '90'>('30');

  const records30Days = [
    { date: '21 Sep 2026', index: 104.5, avgFare: 5600, lowestFare: 2800, status: 'Verified' },
    { date: '25 Sep 2026', index: 102.8, avgFare: 5450, lowestFare: 2750, status: 'Verified' },
    { date: '29 Sep 2026', index: 100.2, avgFare: 5320, lowestFare: 2680, status: 'Verified' },
    { date: '03 Oct 2026', index: 99.4, avgFare: 5280, lowestFare: 2650, status: 'Verified' },
    { date: '07 Oct 2026', index: 98.1, avgFare: 5200, lowestFare: 2600, status: 'Verified' },
    { date: '11 Oct 2026', index: 97.5, avgFare: 5150, lowestFare: 2580, status: 'Verified' },
    { date: '15 Oct 2026', index: 98.2, avgFare: 5210, lowestFare: 2610, status: 'Verified' },
    { date: '19 Oct 2026', index: 97.8, avgFare: 5180, lowestFare: 2590, status: 'Verified' },
    { date: '23 Oct 2026', index: 97.1, avgFare: 5120, lowestFare: 2550, status: 'Verified' },
    { date: '27 Oct 2026', index: 96.9, avgFare: 5090, lowestFare: 2540, status: 'Verified' },
    { date: '02 Nov 2026', index: 96.71, avgFare: 5086, lowestFare: 2529, status: 'Verified' },
  ];

  const handleExportCSV = () => {
    const headers = ['Date', 'Composite Airfare Index', 'Average Fare (INR)', 'Lowest Observed Fare (INR)', 'Audit Status'];
    const rows = records30Days.map((r) => [r.date, r.index, r.avgFare, r.lowestFare, r.status]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `historical_airfare_index_${activeRange}d.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Historical Airfare Data & Indices</span>
        </span>
      </div>

      {/* Header with Range Filters and CSV Button */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Historical Airfare Data
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              Archived Telemetry
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Historical fare distribution, benchmark indices, and longitudinal airfare volatility archives.
          </p>
        </div>

        {/* Filter and Export buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setActiveRange('30')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeRange === '30'
                ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 border border-transparent'
            }`}
          >
            Last 30 Days
          </button>
          <button
            onClick={() => setActiveRange('90')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeRange === '90'
                ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 border border-transparent'
            }`}
          >
            Last 90 Days
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 3 Metric Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1: Period Benchmark Index */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Period Benchmark Index</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            98.4
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Historical baseline normalized at 100.0
          </p>
        </div>

        {/* Metric 2: Period Mean Ticket Price */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Period Mean Ticket Price</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            ₹ 5,230
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Stabilizing following post-monsoon dips
          </p>
        </div>

        {/* Metric 3: Total Samples Analyzed */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Total Samples Analyzed</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            248,566
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Across GDS & direct carrier APIs
          </p>
        </div>
      </div>

      {/* Recorded Daily Price Indices Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            Recorded Daily Price Indices
          </h2>
          <span className="text-xs text-slate-400">
            Showing all stored records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">DATE</th>
                <th className="py-3 px-4">COMPOSITE AIRFARE INDEX</th>
                <th className="py-3 px-4">AVERAGE FARE</th>
                <th className="py-3 px-4">LOWEST OBSERVED FARE</th>
                <th className="py-3 px-4 text-right">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {records30Days.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-slate-800">
                    {row.date}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-blue-600">
                    {row.index.toFixed(1)}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-slate-900">
                    ₹ {row.avgFare.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600">
                    ₹ {row.lowestFare.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full text-[11px] border border-emerald-200">
                      <CheckCircle className="w-3 h-3" />
                      {row.status}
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
