import React, { useState, useEffect } from 'react';
import {
  FileSpreadsheet,
  Download,
  FileText,
  Printer,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  Table,
} from 'lucide-react';
import { api } from '../services/api';

export const ReportsPage: React.FC = () => {
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [reportType, setReportType] = useState<'national_index' | 'corridor_breakdown' | 'historical_inflation'>('national_index');

  useEffect(() => {
    async function fetchReport() {
      try {
        const res = await api.getAirfareReport();
        setReportData(res);
      } catch (err) {
        console.error('Error loading report:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchReport();
  }, []);

  const handleDownloadCsv = () => {
    if (!reportData) return;

    let csvContent = 'data:text/csv;charset=utf-8,';

    if (reportType === 'corridor_breakdown') {
      csvContent += 'Corridor,Base_Price_P0,Current_Price_Pt,DGCA_Weight_Q0,Laspeyres_Index,Volatility_Index,Traffic_Category\n';
      reportData.corridorBreakdown.forEach((r: any) => {
        csvContent += `"${r.route}",${r.basePriceP0},${r.currentPricePt},${r.weightQ0},${r.laspeyresIndex},${r.volatilityIndex},"${r.trafficVolumeCategory}"\n`;
      });
    } else {
      csvContent += 'Month,Date,National_Index,Metro_Trunk_Index,Tier2_Index,Average_Fare_INR,YoY_Inflation_Percent\n';
      reportData.historicalSeries.forEach((h: any) => {
        csvContent += `"${h.month}","${h.date}",${h.nationalIndex},${h.metroCorridorsIndex},${h.tier2CorridorsIndex},${h.averageFare},${h.inflationYoY}\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `AeroPulse_${reportType}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadJson = () => {
    if (!reportData) return;
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(reportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `AeroPulse_Report_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading || !reportData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-xs text-slate-500">
        Compiling National Airfare Index reporting dataset...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
            <FileSpreadsheet className="w-4 h-4" />
            <span>Auditable Aviation Reporting</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            National Airfare Index Reports & Data Export
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Download certified Laspeyres tariff series in CSV, JSON, or printable document formats
          </p>
        </div>

        {/* Export Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadCsv}
            className="px-4 py-2 bg-[#1677D2] hover:bg-sky-600 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleDownloadJson}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-slate-600" />
            <span>Export JSON</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Print or Save as PDF"
          >
            <Printer className="w-4 h-4" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Report Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'national_index', label: '12-Month National Airfare Time Series' },
          { id: 'corridor_breakdown', label: 'Corridor Laspeyres Breakdown & DGCA Weights' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setReportType(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              reportType === tab.id
                ? 'bg-[#071A33] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Report Preview Document */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Official Bulletin
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
              {reportData.reportName}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Published by: {reportData.publishedBy} · Methodology: {reportData.methodology}
            </p>
          </div>
          <div className="text-right text-xs text-slate-400 font-mono">
            <div>Generated: {new Date(reportData.generatedAt).toLocaleDateString()}</div>
            <div>Base Period: Q1 2024 = 100.0</div>
          </div>
        </div>

        {/* Document Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase">National Index</span>
            <span className="text-xl font-extrabold text-[#071A33] font-mono tabular-nums">
              {reportData.metrics.currentNationalIndex}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase">YoY Inflation</span>
            <span className="text-xl font-extrabold text-red-600 font-mono tabular-nums">
              +{reportData.metrics.yearOnYearInflationPercent}%
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Corridors Weighted</span>
            <span className="text-xl font-extrabold text-slate-900 font-mono tabular-nums">
              {reportData.metrics.corridorsMonitored}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Observations Baseline</span>
            <span className="text-xl font-extrabold text-slate-900 font-mono tabular-nums">
              {reportData.metrics.historicalPoints} Months
            </span>
          </div>
        </div>

        {/* Data Table Preview */}
        {reportType === 'national_index' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Month</th>
                  <th className="py-2.5 px-3 text-right">National Index</th>
                  <th className="py-2.5 px-3 text-right">Metro Trunk</th>
                  <th className="py-2.5 px-3 text-right">Tier-2 Regional</th>
                  <th className="py-2.5 px-3 text-right">Avg Fare (INR)</th>
                  <th className="py-2.5 px-3 text-right">YoY Inflation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {reportData.historicalSeries.map((h: any) => (
                  <tr key={h.month} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-sans font-bold text-slate-900">{h.month}</td>
                    <td className="py-3 px-3 text-right font-extrabold text-[#1677D2]">{h.nationalIndex}</td>
                    <td className="py-3 px-3 text-right text-slate-700">{h.metroCorridorsIndex}</td>
                    <td className="py-3 px-3 text-right text-slate-700">{h.tier2CorridorsIndex}</td>
                    <td className="py-3 px-3 text-right text-slate-900 font-semibold">₹{h.averageFare.toLocaleString()}</td>
                    <td className="py-3 px-3 text-right text-red-600 font-semibold">+{h.inflationYoY}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Corridor</th>
                  <th className="py-2.5 px-3 text-right">Base P₀</th>
                  <th className="py-2.5 px-3 text-right">Current Pₜ</th>
                  <th className="py-2.5 px-3 text-right">DGCA Weight Q₀</th>
                  <th className="py-2.5 px-3 text-right">Laspeyres LPI</th>
                  <th className="py-2.5 px-3 text-right">Volatility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {reportData.corridorBreakdown.map((r: any) => (
                  <tr key={r.route} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-sans font-bold text-slate-900">{r.route}</td>
                    <td className="py-3 px-3 text-right text-slate-600">₹{r.basePriceP0}</td>
                    <td className="py-3 px-3 text-right font-bold text-slate-900">₹{r.currentPricePt}</td>
                    <td className="py-3 px-3 text-right text-slate-600">{r.weightQ0}%</td>
                    <td className="py-3 px-3 text-right font-extrabold text-[#1677D2]">{r.laspeyresIndex}</td>
                    <td className="py-3 px-3 text-right text-slate-700">{r.volatilityIndex}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer Notes */}
        <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span>Official statistical document · Prepared for public civil aviation transparency</span>
          <span className="font-semibold text-slate-600">AeroPulse India Aviation Technology Division</span>
        </div>
      </div>
    </div>
  );
};
