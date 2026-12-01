import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Utensils,
  Sparkles,
  ExternalLink,
  Briefcase,
  Luggage,
  Calendar,
  Users,
  Search,
  Check,
  AlertCircle,
  Clock,
  ShieldCheck,
  ChevronDown,
  X,
  Plane,
} from 'lucide-react';
import { AIRPORTS, AIRLINES } from '../data/mockData';
import { api } from '../services/api';
import { FlightOffer } from '../types';

interface FlightSearchPageProps {
  initialOrigin?: string;
  initialDestination?: string;
  initialDate?: string;
  initialCabin?: string;
  onCreateAlertForRoute?: (origin: string, dest: string, fare: number) => void;
  onBackToDashboard?: () => void;
  onSelectNearby5km?: (airportCode: string) => void;
}

export const FlightSearchPage: React.FC<FlightSearchPageProps> = ({
  initialOrigin = 'DEL',
  initialDestination = 'BOM',
  initialDate = '2026-10-20',
  initialCabin = 'economy',
  onCreateAlertForRoute,
  onBackToDashboard,
  onSelectNearby5km,
}) => {
  // Search parameters
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const [travelDate, setTravelDate] = useState(initialDate);
  const [cabinClass, setCabinClass] = useState(initialCabin);
  const [tripType, setTripType] = useState<'One Way' | 'Round Trip' | 'Multi-City'>('One Way');
  const [passengers, setPassengers] = useState('1 Traveler');
  const [isModifyingSearch, setIsModifyingSearch] = useState(false);

  // Flight list & search state
  const [flights, setFlights] = useState<FlightOffer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookingModalFlight, setBookingModalFlight] = useState<FlightOffer | null>(null);

  // Filter & sort states matching reference screen
  const [sortBy, setSortBy] = useState<'lowest_price' | 'duration' | 'departure_time'>('lowest_price');
  const [onlyNonStop, setOnlyNonStop] = useState(false);
  const [selectedAirlineFilter, setSelectedAirlineFilter] = useState<string>('all');

  const executeSearch = async () => {
    if (origin === destination) {
      setError('Origin and destination cannot be the same airport.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await api.searchFlights({
        origin,
        destination,
        travelDate,
        cabinClass,
      });
      setFlights(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch flight tariffs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    executeSearch();
  }, [origin, destination, travelDate, cabinClass]);

  // Swap airports
  const handleSwapAirports = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  // Helper for airline badge color & letter
  const getAirlineBadge = (code: string) => {
    switch (code) {
      case 'SG':
        return { bg: 'bg-[#E51B24]', text: 'SG', label: 'SpiceJet' };
      case 'QP':
        return { bg: 'bg-[#FF6F00]', text: 'QP', label: 'Akasa Air' };
      case '6E':
        return { bg: 'bg-[#001E6C]', text: '6E', label: 'IndiGo' };
      case 'AI':
        return { bg: 'bg-[#D92B27]', text: 'AI', label: 'Air India' };
      case 'IX':
        return { bg: 'bg-[#E64A19]', text: 'IX', label: 'Air India Express' };
      default:
        return { bg: 'bg-slate-800', text: code, label: code };
    }
  };

  // Filter & sort logic
  const filteredFlights = flights
    .filter((f) => {
      if (onlyNonStop && f.stops > 0) return false;
      if (selectedAirlineFilter !== 'all' && f.airlineCode !== selectedAirlineFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'lowest_price') return a.totalFare - b.totalFare;
      if (sortBy === 'duration') return a.durationMinutes - b.durationMinutes;
      if (sortBy === 'departure_time') return a.departureTime.localeCompare(b.departureTime);
      return 0;
    });

  // Calculate Best Flights highlight cards
  // 1. Cheapest
  const cheapestFlight = flights.length > 0
    ? [...flights].sort((a, b) => a.totalFare - b.totalFare)[0]
    : null;

  // 2. Fastest
  const fastestFlight = flights.length > 0
    ? [...flights].sort((a, b) => a.durationMinutes - b.durationMinutes)[0]
    : null;

  // 3. Best Value (direct non-stop with reasonable price, or fallback)
  const nonStopFlights = flights.filter((f) => f.stops === 0);
  const bestValueFlight = nonStopFlights.length > 0
    ? [...nonStopFlights].sort((a, b) => a.totalFare - b.totalFare)[0]
    : flights[0] || null;

  const handleOpenBooking = (flight: FlightOffer) => {
    setBookingModalFlight(flight);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <button
          onClick={onBackToDashboard || (() => window.history.back())}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-slate-200/90 rounded-lg text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-all shadow-2xs w-fit cursor-pointer"
        >
          <span>&larr; Back to Dashboard</span>
        </button>
        <div className="text-xs text-slate-400">
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Flight Search Results</span>
        </div>
      </div>

      {/* Route Summary Header Banner Card matching image_8e3dc285.png */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToDashboard}
            className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer shrink-0"
            title="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {origin} &rarr; {destination}
              </h1>
              <span className="px-3 py-0.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-full text-xs font-semibold">
                {tripType}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Depart: <span className="font-semibold text-slate-700">{travelDate}</span> &bull; 1 Traveler &bull;{' '}
              <span className="capitalize">{cabinClass}</span>
            </p>
          </div>
        </div>

        {/* Action Buttons: Hotels & Food 5km + Modify Search */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => onSelectNearby5km?.(destination)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50/60 hover:bg-amber-100/80 text-amber-900 font-bold text-xs transition-colors cursor-pointer shadow-2xs"
          >
            <Utensils className="w-4 h-4 text-amber-600" />
            <span>Hotels & Food within 5km of {destination}</span>
          </button>
          <button
            onClick={() => setIsModifyingSearch(!isModifyingSearch)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors cursor-pointer shadow-2xs"
          >
            <span>{isModifyingSearch ? 'Close Search Form' : 'Modify Search'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Modify Search Form */}
      {isModifyingSearch && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-md space-y-4 animate-in fade-in slide-in-from-top-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Modify Flight Search Parameters</h3>
            <button
              onClick={() => setIsModifyingSearch(false)}
              className="text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {(['One Way', 'Round Trip', 'Multi-City'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTripType(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  tripType === t
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeSearch();
              setIsModifyingSearch(false);
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
          >
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                FROM
              </label>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600"
              >
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  TO
                </label>
                <button
                  type="button"
                  onClick={handleSwapAirports}
                  className="text-[10px] text-blue-600 font-semibold hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <ArrowUpDown className="w-2.5 h-2.5" /> Swap
                </button>
              </div>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600"
              >
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                DEPARTURE DATE
              </label>
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                CABIN CLASS
              </label>
              <select
                value={cabinClass}
                onChange={(e) => setCabinClass(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600"
              >
                <option value="economy">Economy</option>
                <option value="premium_economy">Premium Economy</option>
                <option value="business">Business</option>
              </select>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Search className="w-4 h-4" />
                <span>{loading ? 'Searching...' : 'Search Flights'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Best Flights for You (Outbound Leg) - 3 Highlight Cards matching image_8e3dc285.png */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span>Best Flights for You (Outbound Leg)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Best Value (Blue) */}
          {bestValueFlight && (
            <div className="bg-white rounded-2xl p-5 border border-blue-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-blue-600 text-white text-[11px] font-bold rounded-full flex items-center gap-1">
                    <span>★</span> Best Value
                  </span>
                  <span className="text-xl font-extrabold text-blue-600 font-mono tabular-nums">
                    ₹ {bestValueFlight.totalFare.toLocaleString()}
                  </span>
                </div>

                <div className="mt-3.5">
                  <h4 className="text-sm font-bold text-slate-900">
                    {bestValueFlight.airlineName} ({bestValueFlight.flightNumber})
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {bestValueFlight.departureTime} &rarr; {bestValueFlight.arrivalTime} (
                    {Math.floor(bestValueFlight.durationMinutes / 60)}h{' '}
                    {bestValueFlight.durationMinutes % 60}m)
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mt-2.5">
                  Optimal balance of affordable fare (₹ {bestValueFlight.totalFare.toLocaleString()}),{' '}
                  {bestValueFlight.stops === 0 ? 'direct non-stop flight' : '1 stop flight'}, and
                  convenient timing ({bestValueFlight.departureTime}).
                </p>
              </div>

              <button
                onClick={() => handleOpenBooking(bestValueFlight)}
                className="w-full mt-4 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Select & Book Official</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Card 2: Cheapest Flight (Green) */}
          {cheapestFlight && (
            <div className="bg-white rounded-2xl p-5 border border-emerald-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-emerald-600 text-white text-[11px] font-bold rounded-full flex items-center gap-1">
                    <span>🏷</span> Cheapest Flight
                  </span>
                  <span className="text-xl font-extrabold text-emerald-600 font-mono tabular-nums">
                    ₹ {cheapestFlight.totalFare.toLocaleString()}
                  </span>
                </div>

                <div className="mt-3.5">
                  <h4 className="text-sm font-bold text-slate-900">
                    {cheapestFlight.airlineName} ({cheapestFlight.flightNumber})
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {cheapestFlight.departureTime} &rarr; {cheapestFlight.arrivalTime} (
                    {Math.floor(cheapestFlight.durationMinutes / 60)}h{' '}
                    {cheapestFlight.durationMinutes % 60}m)
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mt-2.5">
                  Lowest available ticket price at ₹ {cheapestFlight.totalFare.toLocaleString()} with
                  verified seat availability.
                </p>
              </div>

              <button
                onClick={() => handleOpenBooking(cheapestFlight)}
                className="w-full mt-4 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Select & Book Official</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Card 3: Fastest Flight (Orange) */}
          {fastestFlight && (
            <div className="bg-white rounded-2xl p-5 border border-amber-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-amber-600 text-white text-[11px] font-bold rounded-full flex items-center gap-1">
                    <span>⚡</span> Fastest Flight
                  </span>
                  <span className="text-xl font-extrabold text-amber-600 font-mono tabular-nums">
                    ₹ {fastestFlight.totalFare.toLocaleString()}
                  </span>
                </div>

                <div className="mt-3.5">
                  <h4 className="text-sm font-bold text-slate-900">
                    {fastestFlight.airlineName} ({fastestFlight.flightNumber})
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {fastestFlight.departureTime} &rarr; {fastestFlight.arrivalTime} (
                    {Math.floor(fastestFlight.durationMinutes / 60)}h{' '}
                    {fastestFlight.durationMinutes % 60}m)
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mt-2.5">
                  Shortest travel time of {Math.floor(fastestFlight.durationMinutes / 60)}h{' '}
                  {fastestFlight.durationMinutes % 60}m with direct nonstop connection departing at{' '}
                  {fastestFlight.departureTime}.
                </p>
              </div>

              <button
                onClick={() => handleOpenBooking(fastestFlight)}
                className="w-full mt-4 py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Select & Book Official</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter & Sort Controls Bar matching image_8e3dc285.png */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
        {/* Left: Sort by buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-slate-500">Sort by:</span>
          <button
            onClick={() => setSortBy('lowest_price')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              sortBy === 'lowest_price'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Lowest Price
          </button>
          <button
            onClick={() => setSortBy('duration')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              sortBy === 'duration'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Duration
          </button>
          <button
            onClick={() => setSortBy('departure_time')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              sortBy === 'departure_time'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Departure Time
          </button>
        </div>

        {/* Right: Non-stop filter & Airline Dropdown */}
        <div className="flex items-center gap-4 flex-wrap">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyNonStop}
              onChange={(e) => setOnlyNonStop(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>Non-stop flights only</span>
          </label>

          <div className="relative">
            <select
              value={selectedAirlineFilter}
              onChange={(e) => setSelectedAirlineFilter(e.target.value)}
              className="appearance-none bg-white border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-600 cursor-pointer shadow-2xs"
            >
              <option value="all">All Airlines</option>
              <option value="SG">SpiceJet (SG)</option>
              <option value="QP">Akasa Air (QP)</option>
              <option value="6E">IndiGo (6E)</option>
              <option value="AI">Air India (AI)</option>
              <option value="IX">Air India Express (IX)</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Flight Results List matching image_8e3dc285.png */}
      <div className="space-y-3">
        {filteredFlights.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-12 text-center space-y-3">
            <Plane className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No flights matched your filter</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try turning off the non-stop filter or selecting &quot;All Airlines&quot; to see all options for {origin} &rarr; {destination}.
            </p>
            <button
              onClick={() => {
                setOnlyNonStop(false);
                setSelectedAirlineFilter('all');
              }}
              className="px-4 py-2 text-xs font-semibold text-blue-600 bg-blue-50 rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredFlights.map((flight) => {
            const badge = getAirlineBadge(flight.airlineCode);
            const hours = Math.floor(flight.durationMinutes / 60);
            const mins = flight.durationMinutes % 60;

            return (
              <div
                key={flight.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:shadow-sm transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                {/* 1. Airline Square Color Badge & Name */}
                <div className="flex items-center gap-3.5 min-w-[200px]">
                  <div
                    className={`w-12 h-12 rounded-xl ${badge.bg} text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-2xs`}
                  >
                    {badge.text}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{flight.airlineName}</h4>
                    <p className="text-xs text-slate-500 font-medium">
                      {flight.flightNumber} &bull; {flight.aircraft}
                    </p>
                  </div>
                </div>

                {/* 2. Schedule: Departure, Duration Timeline, Arrival */}
                <div className="flex items-center justify-between sm:justify-center gap-6 sm:gap-8 flex-1">
                  {/* Departure */}
                  <div className="text-left sm:text-right min-w-[70px]">
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono tracking-tight">
                      {flight.departureTime}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">{flight.origin.code}</div>
                  </div>

                  {/* Flight Timeline */}
                  <div className="flex flex-col items-center min-w-[140px] sm:min-w-[180px]">
                    <span className="text-xs font-medium text-slate-600 mb-1">
                      {hours}h {mins}m
                    </span>
                    <div className="w-full relative flex items-center justify-center">
                      <div className="w-full h-0.5 bg-slate-200" />
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${
                          flight.stops > 0 ? 'bg-amber-500' : 'bg-blue-600'
                        } absolute`}
                      />
                    </div>
                    <span
                      className={`text-[11px] font-semibold mt-1 ${
                        flight.stops > 0 ? 'text-amber-600' : 'text-emerald-600'
                      }`}
                    >
                      {flight.stopDetails || (flight.stops === 0 ? 'Direct Non-stop' : `${flight.stops} Stop`)}
                    </span>
                  </div>

                  {/* Arrival */}
                  <div className="text-right sm:text-left min-w-[70px]">
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono tracking-tight">
                      {flight.arrivalTime}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">{flight.destination.code}</div>
                  </div>
                </div>

                {/* 3. Baggage Specs */}
                <div className="text-xs text-slate-500 space-y-1.5 min-w-[130px] border-l border-slate-100 pl-4 hidden md:block">
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                    <span>Cabin: {flight.baggageCabinKg} kg</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Luggage className="w-3.5 h-3.5 text-slate-400" />
                    <span>Check-in: {flight.baggageCheckInKg} kg</span>
                  </div>
                </div>

                {/* 4. Fare & Book Button */}
                <div className="flex items-center sm:items-end justify-between lg:flex-col lg:justify-center lg:items-end gap-2 min-w-[180px] pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="text-left lg:text-right">
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight tabular-nums">
                      ₹ {flight.totalFare.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Total for 1 pax (incl. taxes)
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenBooking(flight)}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>Book Official</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Official Booking Modal */}
      {bookingModalFlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Direct Airline Portal</span>
              </div>
              <button
                onClick={() => setBookingModalFlight(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl ${
                    getAirlineBadge(bookingModalFlight.airlineCode).bg
                  } text-white font-bold text-base flex items-center justify-center shadow-xs`}
                >
                  {getAirlineBadge(bookingModalFlight.airlineCode).text}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {bookingModalFlight.airlineName} &bull; {bookingModalFlight.flightNumber}
                  </h3>
                  <p className="text-xs text-slate-500">{bookingModalFlight.aircraft}</p>
                </div>
              </div>

              <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Departure</span>
                    <p className="text-base font-extrabold text-slate-900 font-mono">
                      {bookingModalFlight.departureTime} {bookingModalFlight.origin.code}
                    </p>
                    <p className="text-xs text-slate-500">{bookingModalFlight.origin.city}</p>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400">Duration</span>
                    <p className="text-xs font-bold text-slate-700">
                      {Math.floor(bookingModalFlight.durationMinutes / 60)}h{' '}
                      {bookingModalFlight.durationMinutes % 60}m
                    </p>
                    <span className="text-[10px] text-emerald-600 font-semibold">
                      {bookingModalFlight.stops === 0 ? 'Non-Stop' : `${bookingModalFlight.stops} Stop`}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Arrival</span>
                    <p className="text-base font-extrabold text-slate-900 font-mono">
                      {bookingModalFlight.arrivalTime} {bookingModalFlight.destination.code}
                    </p>
                    <p className="text-xs text-slate-500">{bookingModalFlight.destination.city}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Lock-in Fare:</span>
                  <span className="text-xl font-extrabold text-blue-600 font-mono">
                    ₹ {bookingModalFlight.totalFare.toLocaleString()}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                You will be redirected directly to the official reservation system of{' '}
                <strong className="text-slate-800">{bookingModalFlight.airlineName}</strong> with 0% extra booking convenience fees.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setBookingModalFlight(null)}
                className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <a
                href={bookingModalFlight.bookingUrl || 'https://www.spicejet.com'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setBookingModalFlight(null)}
                className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-center"
              >
                <span>Proceed to Carrier Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
