import React, { useState, useEffect } from 'react';
import {
  Radio,
  Search,
  Plane,
  Clock,
  AlertCircle,
  CheckCircle2,
  MapPin,
  Calendar,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { api } from '../services/api';
import { FlightStatusRecord } from '../types';

export const FlightStatusPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [flights, setFlights] = useState<FlightStatusRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date().toLocaleTimeString());

  const searchFlights = async (searchTerm = '') => {
    setLoading(true);
    try {
      const res = await api.getFlightStatus(searchTerm);
      setFlights(res.data);
      setLastRefreshed(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('Error fetching flight status:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchFlights();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchFlights(query);
  };

  const getStatusBadge = (status: string, delayMins: number) => {
    switch (status) {
      case 'ON_TIME':
        return (
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            On Time
          </span>
        );
      case 'DELAYED':
        return (
          <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            Delayed ({delayMins}m)
          </span>
        );
      case 'BOARDING':
        return (
          <span className="text-xs font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-md flex items-center gap-1 animate-pulse">
            <Radio className="w-3.5 h-3.5" />
            Now Boarding
          </span>
        );
      case 'LANDED':
        return (
          <span className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
            Landed & Arrived
          </span>
        );
      default:
        return (
          <span className="text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
            <Radio className="w-4 h-4" />
            <span>Real-Time Flight Tracker</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Flight Status & Live Radar
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Monitor gate assignments, runway delays, estimated departure & arrival times
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Last synced: {lastRefreshed}</span>
          <button
            onClick={() => searchFlights(query)}
            disabled={loading}
            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer"
            title="Refresh Status"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Flight Search Input */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by flight number (e.g. 6E-2145, AI-542, QP-1332) or airport..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-[#1677D2] focus:bg-white"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-[#071A33] hover:bg-[#1677D2] text-white font-bold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Querying...' : 'Track Flight'}</span>
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-700">Quick track:</span>
          {['6E-2145', 'AI-542', 'QP-1332', '6E-821', 'AI-804'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setQuery(code);
                searchFlights(code);
              }}
              className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono cursor-pointer"
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* Flight Status Cards */}
      <div className="space-y-4">
        {flights.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
            <Plane className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="font-bold text-slate-800">No active flights found for this query.</p>
            <p className="text-xs text-slate-500 mt-1">
              Verify the flight code or check our popular corridor shortcuts above.
            </p>
          </div>
        ) : (
          flights.map((f) => (
            <div
              key={f.flightNumber}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-sky-300 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#071A33] text-sky-400 font-bold flex items-center justify-center text-xs shrink-0">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-extrabold text-slate-900 font-mono">
                        {f.flightNumber}
                      </span>
                      <span className="text-xs font-semibold text-slate-600">· {f.airline}</span>
                    </div>
                    <div className="text-[11px] text-slate-400">{f.aircraft}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {getStatusBadge(f.status, f.delayMinutes)}
                </div>
              </div>

              {/* Progress & Route Times */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Origin */}
                <div className="md:col-span-4 text-left">
                  <div className="text-2xl font-extrabold text-slate-900 font-mono">{f.originCode}</div>
                  <div className="text-xs font-semibold text-slate-700">{f.originCity}</div>
                  <div className="mt-2 text-xs text-slate-500 space-y-0.5">
                    <div>
                      Sched Dep: <span className="font-mono font-bold text-slate-800">{f.scheduledDeparture}</span>
                    </div>
                    <div>
                      Est Dep:{' '}
                      <span
                        className={`font-mono font-bold ${
                          f.delayMinutes > 0 ? 'text-amber-700' : 'text-slate-800'
                        }`}
                      >
                        {f.estimatedDeparture}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Route Track Graphic */}
                <div className="md:col-span-4 text-center px-4 space-y-1.5">
                  <div className="relative flex items-center justify-center">
                    <div className="w-full h-1 bg-slate-200 rounded-full" />
                    <div
                      className="absolute w-3 h-3 rounded-full bg-[#1677D2] border-2 border-white shadow-xs"
                      style={{
                        left:
                          f.status === 'LANDED'
                            ? '100%'
                            : f.status === 'DEPARTED'
                            ? '50%'
                            : f.status === 'BOARDING'
                            ? '10%'
                            : '0%',
                      }}
                    />
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500">
                    {f.status === 'LANDED'
                      ? 'Flight Completed'
                      : f.status === 'DEPARTED'
                      ? 'En Route (Airborne)'
                      : f.status === 'BOARDING'
                      ? 'Final Boarding Call'
                      : 'Scheduled Departure'}
                  </div>
                </div>

                {/* Destination */}
                <div className="md:col-span-4 text-right">
                  <div className="text-2xl font-extrabold text-slate-900 font-mono">{f.destinationCode}</div>
                  <div className="text-xs font-semibold text-slate-700">{f.destinationCity}</div>
                  <div className="mt-2 text-xs text-slate-500 space-y-0.5">
                    <div>
                      Sched Arr: <span className="font-mono font-bold text-slate-800">{f.scheduledArrival}</span>
                    </div>
                    <div>
                      Est Arr:{' '}
                      <span
                        className={`font-mono font-bold ${
                          f.delayMinutes > 0 ? 'text-amber-700' : 'text-slate-800'
                        }`}
                      >
                        {f.estimatedArrival}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terminal, Gate, Baggage Belt Info Strip */}
              <div className="pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50/70 p-3 rounded-lg">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Terminal</span>
                  <span className="font-bold text-slate-800 font-mono">{f.terminal}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Gate</span>
                  <span className="font-bold text-slate-800 font-mono">{f.gate}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Baggage Carousel</span>
                  <span className="font-bold text-slate-800 font-mono">{f.baggageBelt}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Data Feed</span>
                  <span className="text-slate-600 text-[11px] font-medium">{f.lastUpdated}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
