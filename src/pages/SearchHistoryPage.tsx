import React, { useState } from 'react';
import {
  ArrowLeft,
  Search,
  RotateCw,
  Trash2,
  Plane,
  Clock,
  Calendar,
  User,
} from 'lucide-react';
import { SEARCH_HISTORY_SAMPLE } from '../data/mockData';
import { SearchHistoryItem } from '../types';

interface SearchHistoryPageProps {
  onBackToDashboard?: () => void;
  onSearchAgain?: (origin: string, destination: string, travelDate: string, cabinClass: string) => void;
}

export const SearchHistoryPage: React.FC<SearchHistoryPageProps> = ({
  onBackToDashboard,
  onSearchAgain,
}) => {
  const [historyItems, setHistoryItems] = useState<SearchHistoryItem[]>(SEARCH_HISTORY_SAMPLE);

  const clearAll = () => {
    setHistoryItems([]);
  };

  const removeItem = (id: string) => {
    setHistoryItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReSearch = (item: SearchHistoryItem) => {
    if (onSearchAgain) {
      onSearchAgain(item.origin, item.destination, item.travelDate, item.cabinClass.toLowerCase());
    }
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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Search History & Recent Queries</span>
        </span>
      </div>

      {/* Header Banner & Clear Action */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Recent Search Activity
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              Telemetry Search Logs • {historyItems.length} Searches
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Quickly re-execute previous airfare queries with current live rates and availability.
          </p>
        </div>

        {historyItems.length > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {/* History Items Rows */}
      <div className="space-y-3">
        {historyItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200/80">
            <Clock className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No search logs available</h3>
            <p className="text-xs text-slate-400 mt-1">
              Your recent flight searches across India will appear here.
            </p>
          </div>
        ) : (
          historyItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Plane className="w-5 h-5 -rotate-45" />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-slate-900 font-mono">
                      {item.route}
                    </span>
                    <span className="text-xs text-slate-500">
                      ({item.origin === 'DEL' ? 'New Delhi to Mumbai' : item.origin === 'BLR' ? 'Bengaluru to Goa' : 'Hyderabad to New Delhi'})
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {item.travelDate}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      {item.passengers} pax
                    </span>
                    <span>•</span>
                    <span>{item.cabinClass}</span>
                    <span>•</span>
                    <span className="text-slate-400">{item.timeAgo}</span>
                  </div>
                </div>
              </div>

              {/* Lowest at search & Re-execute Button */}
              <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                <div className="text-left sm:text-right">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                    Lowest at search
                  </span>
                  <span className="text-base font-bold text-slate-900 font-mono">
                    ₹ {item.lowestFareAtSearchInr.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleReSearch(item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Search Again</span>
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                    title="Remove from history"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
