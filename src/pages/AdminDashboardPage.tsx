import React, { useState } from 'react';
import {
  ArrowLeft,
  RotateCw,
  Server,
  Activity,
  Cpu,
  Database,
  CheckCircle,
  Clock,
  Layers,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { INGESTION_JOBS_SAMPLE } from '../data/mockData';
import { IngestionJobTask } from '../types';

interface AdminDashboardPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [isRunningIngestion, setIsRunningIngestion] = useState(false);
  const [tasks, setTasks] = useState<IngestionJobTask[]>(INGESTION_JOBS_SAMPLE);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleRunIngestion = () => {
    setIsRunningIngestion(true);
    setToastMessage('Triggering live scheduled ingestion across trunk corridors...');

    setTimeout(() => {
      const newJob: IngestionJobTask = {
        jobId: `JOB-${Math.floor(9025 + Math.random() * 50)}`,
        routeSweep: 'DEL-BOM / BLR-DEL (Real-time Sweep)',
        recordsAdded: Math.floor(65 + Math.random() * 30),
        executionTimeSec: +(1.0 + Math.random() * 0.8).toFixed(1),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        status: 'Success',
      };
      setTasks((prev) => [newJob, ...prev]);
      setIsRunningIngestion(false);
      setToastMessage(`Ingestion successful: Added ${newJob.recordsAdded} verified fare points!`);
      setTimeout(() => setToastMessage(null), 4000);
    }, 1200);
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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Admin & Pipeline Health Dashboard</span>
        </span>
      </div>

      {/* Header Banner & Run Ingestion Action */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Admin & Pipeline Dashboard
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Super Admin Mode
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            System uptime, airfare ingestion telemetry, caching layers, and scheduled crawler workers.
          </p>
        </div>

        <button
          onClick={handleRunIngestion}
          disabled={isRunningIngestion}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all shadow-md shadow-blue-500/20 cursor-pointer disabled:opacity-60 self-start md:self-auto shrink-0"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isRunningIngestion ? 'animate-spin' : ''}`} />
          <span>{isRunningIngestion ? 'Executing Ingestion...' : 'Run Ingestion Now'}</span>
        </button>
      </div>

      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2 animate-in fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Section 1: SYSTEM HEALTH & SERVICES (4 Cards) */}
      <div className="space-y-2.5">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
          System Health & Services
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: API Gateway */}
          <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Server className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-medium block">API Gateway</span>
                <span className="text-base font-bold text-slate-900 block mt-0.5">Healthy</span>
                <span className="text-[10px] text-slate-400 font-mono">99.98% uptime</span>
              </div>
            </div>
          </div>

          {/* Card 2: Data Scrapers */}
          <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-medium block">Data Scrapers</span>
                <span className="text-base font-bold text-slate-900 block mt-0.5">Active</span>
                <span className="text-[10px] text-slate-400 font-mono">42 req/min</span>
              </div>
            </div>
          </div>

          {/* Card 3: Redis Cache */}
          <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-medium block">Redis Cache</span>
                <span className="text-base font-bold text-slate-900 block mt-0.5">Optimal</span>
                <span className="text-[10px] text-slate-400 font-mono">94.2% hit rate</span>
              </div>
            </div>
          </div>

          {/* Card 4: Index Database */}
          <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-medium block">Index Database</span>
                <span className="text-base font-bold text-slate-900 block mt-0.5">Healthy</span>
                <span className="text-[10px] text-slate-400 font-mono">12ms latency</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Metric Headlines (4 Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Scrapes Completed Today</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            1,245
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Active Monitored Routes</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            4,196
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Fare Drop Alerts Sent</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            12,184
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Total Telemetry Points</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            2,48,566
          </p>
        </div>
      </div>

      {/* Section 3: Recent Data Ingestion Tasks Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            Recent Data Ingestion Tasks
          </h2>
          <span className="text-[11px] text-slate-400">
            Auto-polls every 15 mins
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">JOB ID</th>
                <th className="py-3 px-4">ROUTE SWEEP</th>
                <th className="py-3 px-4">RECORDS ADDED</th>
                <th className="py-3 px-4">EXECUTION TIME</th>
                <th className="py-3 px-4">TIMESTAMP</th>
                <th className="py-3 px-4 text-right">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {tasks.map((task) => (
                <tr key={task.jobId} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                    {task.jobId}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-800">
                    {task.routeSweep}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-blue-600 font-semibold">
                    {task.recordsAdded} fares
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600">
                    {task.executionTimeSec}s
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">
                    {task.timestamp}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full text-[11px] border border-emerald-200">
                      <CheckCircle className="w-3 h-3" />
                      {task.status}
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
