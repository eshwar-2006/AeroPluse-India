import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Trash2,
  CheckCircle2,
  Bell,
  Eye,
  EyeOff,
  Plane,
  Bookmark,
  Clock,
  X,
  AlertTriangle,
} from 'lucide-react';
import { SAVED_TRIPS_SAMPLE, SEARCH_HISTORY_SAMPLE } from '../data/mockData';

interface PriceAlertsPageProps {
  initialOrigin?: string;
  initialDest?: string;
  initialTarget?: number;
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

interface AlertItem {
  id: string;
  origin: string;
  destination: string;
  travelDate: string;
  targetThreshold: number;
  currentLowestFare: number;
  status: 'Active Scheduler' | 'Paused' | 'Target Reached';
  createdDate: string;
  paused: boolean;
}

export const PriceAlertsPage: React.FC<PriceAlertsPageProps> = ({
  initialOrigin = 'DEL',
  initialDest = 'BOM',
  initialTarget = 3500,
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [activeTab, setActiveTab] = useState<'alerts' | 'saved' | 'history'>('alerts');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [alerts, setAlerts] = useState<AlertItem[]>([
    {
      id: 'alert-1',
      origin: 'DEL',
      destination: 'BOM',
      travelDate: '2026-10-25',
      targetThreshold: 3500,
      currentLowestFare: 4250,
      status: 'Active Scheduler',
      createdDate: '15 Oct 2026',
      paused: false,
    },
    {
      id: 'alert-2',
      origin: 'BLR',
      destination: 'GOI',
      travelDate: '2026-10-28',
      targetThreshold: 3200,
      currentLowestFare: 2950,
      status: 'Target Reached',
      createdDate: '17 Oct 2026',
      paused: false,
    },
    {
      id: 'alert-3',
      origin: 'DEL',
      destination: 'BLR',
      travelDate: '2026-11-04',
      targetThreshold: 4500,
      currentLowestFare: 5120,
      status: 'Paused',
      createdDate: '18 Oct 2026',
      paused: true,
    },
  ]);

  // Form State for Create New Alert Modal
  const [newOrigin, setNewOrigin] = useState(initialOrigin);
  const [newDest, setNewDest] = useState(initialDest);
  const [newDate, setNewDate] = useState('2026-11-15');
  const [newTarget, setNewTarget] = useState(initialTarget);

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const created: AlertItem = {
      id: `alert-${Date.now()}`,
      origin: newOrigin,
      destination: newDest,
      travelDate: newDate,
      targetThreshold: Number(newTarget),
      currentLowestFare: Math.round(Number(newTarget) * 1.15),
      status: 'Active Scheduler',
      createdDate: 'Today',
      paused: false,
    };
    setAlerts((prev) => [created, ...prev]);
    setIsModalOpen(false);
  };

  const togglePause = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const newPaused = !a.paused;
          return {
            ...a,
            paused: newPaused,
            status: newPaused ? 'Paused' : a.currentLowestFare <= a.targetThreshold ? 'Target Reached' : 'Active Scheduler',
          };
        }
        return a;
      })
    );
  };

  const removeAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Price Alerts & Drop Monitors</span>
        </span>
      </div>

      {/* Header and + Create New Alert button */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Price Alerts & Saved Travel
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              15-Min Scheduled Sweeps
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Automated fare drop monitors, bookmarked flight options, and previous search histories.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all shadow-md shadow-blue-500/20 cursor-pointer self-start md:self-auto shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Alert</span>
        </button>
      </div>

      {/* 3 Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('alerts')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'alerts'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Bell className="w-3.5 h-3.5" />
          <span>Active Price Alerts ({alerts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'saved'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Saved Flights & Packages ({SAVED_TRIPS_SAMPLE.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'history'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Search History</span>
        </button>
      </div>

      {/* Tab 1: Active Price Alerts Grid */}
      {activeTab === 'alerts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {alerts.map((alert) => {
            const isTargetReached = alert.currentLowestFare <= alert.targetThreshold;
            const diffInr = Math.abs(alert.currentLowestFare - alert.targetThreshold);

            return (
              <div
                key={alert.id}
                className={`bg-white rounded-2xl p-5 border flex flex-col justify-between transition-all ${
                  isTargetReached
                    ? 'border-emerald-400 bg-emerald-50/10 shadow-md ring-2 ring-emerald-500/20'
                    : alert.paused
                    ? 'border-slate-200/80 bg-slate-50/50 opacity-80'
                    : 'border-slate-200/80 shadow-2xs hover:shadow-md'
                }`}
              >
                <div>
                  {/* Card Header: Route & Actions */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="font-bold text-slate-900 text-base font-mono">
                        {alert.origin} → {alert.destination}
                      </h3>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        Travel Date: {alert.travelDate}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => togglePause(alert.id)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                        title={alert.paused ? 'Resume alert sweeps' : 'Pause alert sweeps'}
                      >
                        {alert.paused ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => removeAlert(alert.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                        title="Delete alert"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Pricing Thresholds */}
                  <div className="grid grid-cols-2 gap-3 my-4 text-xs">
                    <div>
                      <span className="text-slate-400 font-medium block">Target Threshold:</span>
                      <span className="text-base font-bold text-slate-900 font-mono block mt-0.5">
                        ₹ {alert.targetThreshold.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Current Lowest Live Fare:</span>
                      <span className="text-base font-bold text-slate-900 font-mono block mt-0.5">
                        ₹ {alert.currentLowestFare.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Status Banner */}
                  {isTargetReached ? (
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Target Reached! Fare dropped to ₹ {alert.currentLowestFare}</span>
                    </div>
                  ) : alert.paused ? (
                    <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 text-xs font-medium flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>Scheduler Paused. Click eye to resume checks.</span>
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-medium flex items-center gap-2">
                      <Bell className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Checking every 15 min. ₹ {diffInr} above threshold.</span>
                    </div>
                  )}
                </div>

                {/* Footer Metadata */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100 text-[10px] text-slate-400">
                  <span>Created {alert.createdDate}</span>
                  <span className="font-medium text-slate-500">Status: {alert.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Saved Flights & Packages */}
      {activeTab === 'saved' && (
        <div className="space-y-3">
          {SAVED_TRIPS_SAMPLE.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  {item.type === 'flight' ? <Plane className="w-5 h-5 -rotate-45" /> : <Bookmark className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                  <p className="text-xs text-slate-500">{item.subtitle}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{item.details}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-base font-bold font-mono text-slate-900">
                  ₹ {item.priceInr.toLocaleString('en-IN')}
                </span>
                <button
                  onClick={() => alert(`Redirecting to booking for ${item.title}`)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Search History */}
      {activeTab === 'history' && (
        <div className="space-y-3">
          {SEARCH_HISTORY_SAMPLE.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h3 className="font-bold text-slate-900 text-sm font-mono">{item.route}</h3>
                <p className="text-xs text-slate-500">{item.travelDate} • {item.passengers} pax • {item.cabinClass}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-xs text-slate-500">
                  Lowest: <span className="font-bold font-mono text-slate-900">₹ {item.lowestFareAtSearchInr.toLocaleString('en-IN')}</span>
                </span>
                <button
                  onClick={() => onNavigateTab && onNavigateTab('search-flights')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Search Again
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create New Alert Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold text-slate-900 mb-1">
              Create 15-Min Fare Drop Monitor
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              We monitor reservation buckets every 15 minutes and ping you when fares breach your target.
            </p>

            <form onSubmit={handleCreateAlert} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-500 block mb-1">Origin Airport</label>
                  <select
                    value={newOrigin}
                    onChange={(e) => setNewOrigin(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold"
                  >
                    <option value="DEL">Delhi (DEL)</option>
                    <option value="BOM">Mumbai (BOM)</option>
                    <option value="BLR">Bengaluru (BLR)</option>
                    <option value="HYD">Hyderabad (HYD)</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">Destination Airport</label>
                  <select
                    value={newDest}
                    onChange={(e) => setNewDest(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold"
                  >
                    <option value="BOM">Mumbai (BOM)</option>
                    <option value="DEL">Delhi (DEL)</option>
                    <option value="GOI">Goa (GOI)</option>
                    <option value="BLR">Bengaluru (BLR)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Travel Date</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold"
                />
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Target Threshold Fare (INR ₹)</label>
                <input
                  type="number"
                  value={newTarget}
                  onChange={(e) => setNewTarget(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors cursor-pointer mt-2"
              >
                Start Active Surveillance
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
