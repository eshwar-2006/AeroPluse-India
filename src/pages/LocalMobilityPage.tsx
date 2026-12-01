import React, { useState, useEffect } from 'react';
import {
  Bus,
  Car,
  Train,
  Bike,
  MapPin,
  Clock,
  DollarSign,
  ExternalLink,
  ShieldCheck,
  Navigation,
  ArrowRight,
  Calculator,
  Smartphone,
  Star,
  CheckCircle2,
  X,
  Phone,
  Zap,
  Info,
} from 'lucide-react';
import { api } from '../services/api';
import { MobilityOption } from '../types';
import { DIRECT_TRAVEL_APPS } from '../data/mockData';

interface LocalMobilityPageProps {
  onBack?: () => void;
}

export const LocalMobilityPage: React.FC<LocalMobilityPageProps> = ({ onBack }) => {
  const [selectedAirport, setSelectedAirport] = useState('HYD');
  const [options, setOptions] = useState<MobilityOption[]>([]);
  const [loading, setLoading] = useState(true);

  // Estimator Calculator State
  const [calcDistanceKm, setCalcDistanceKm] = useState(28);

  // Ride Booking Modal State
  const [modalApp, setModalApp] = useState<{
    name: string;
    directBookingUrl: string;
    badge: string;
    tagline: string;
    brandColor?: string;
  } | null>(null);
  const [passengerTerminal, setPassengerTerminal] = useState('Terminal 1 (Arrivals)');
  const [destinationAddress, setDestinationAddress] = useState('City Center / Hotel');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const airportList = [
    { code: 'HYD', name: 'Rajiv Gandhi Int’l Airport (RGIA)', city: 'Hyderabad' },
    { code: 'DEL', name: 'Indira Gandhi Int’l Airport (IGI)', city: 'New Delhi' },
    { code: 'BLR', name: 'Kempegowda Int’l Airport (KIA)', city: 'Bengaluru' },
    { code: 'BOM', name: 'Chhatrapati Shivaji Maharaj (CSMIA)', city: 'Mumbai' },
  ];

  useEffect(() => {
    async function fetchMobility() {
      setLoading(true);
      try {
        const res = await api.getMobility(selectedAirport);
        setOptions(res.data);
      } catch (err) {
        console.error('Error fetching mobility:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchMobility();
  }, [selectedAirport]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Back Navigation */}
      {onBack && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors w-fit cursor-pointer group"
          >
            <ArrowRight className="w-3.5 h-3.5 rotate-180 group-hover:-translate-x-0.5 transition-transform" />
            <span>&larr; Back to Dashboard</span>
          </button>
          <span className="text-[11px] text-slate-400">
            AeroPulse India &gt; <span className="text-slate-600 font-medium">Airport Mobility & City Transit</span>
          </span>
        </div>
      )}

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
          <Bus className="w-4 h-4" />
          <span>Multimodal Airport Transit</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Airport Mobility & City Connectivity
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Connect your flight with authorized airport electric shuttles, express metros, and direct travel apps with instant booking links
        </p>
      </div>

      {/* Airport Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2">
          Select Airport:
        </span>
        {airportList.map((ap) => (
          <button
            key={ap.code}
            onClick={() => setSelectedAirport(ap.code)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedAirport === ap.code
                ? 'bg-[#071A33] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {ap.city} ({ap.code})
          </button>
        ))}
      </div>

      {/* DIRECT TRAVELLING APPS SECTION (User Explicitly Requested) */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0B2545] to-[#134074] text-white rounded-3xl p-6 sm:p-8 shadow-lg space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Direct Travelling Apps & Instant Booking Links</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mt-1">
              Direct Travel Apps to Travel from {selectedAirport}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Tap any verified travel app to launch instant booking directly for your flight arrival. Zero search delays — designated pickup lanes with real-time driver dispatch.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold bg-white/10 px-3.5 py-2 rounded-xl backdrop-blur-xs border border-white/15 self-start md:self-auto shrink-0">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Instant App Launch • Direct Links</span>
          </div>
        </div>

        {/* Grid of 5 Direct Travel Apps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DIRECT_TRAVEL_APPS.map((app) => (
            <div
              key={app.id}
              className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 hover:border-white/30 rounded-2xl p-4.5 flex flex-col justify-between space-y-4 transition-all group"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold uppercase ${
                      app.id === 'app-uber'
                        ? 'bg-black text-white'
                        : app.id === 'app-ola'
                        ? 'bg-amber-400 text-slate-950 font-black'
                        : app.id === 'app-rapido'
                        ? 'bg-yellow-400 text-slate-900 font-black'
                        : app.id === 'app-makemytrip'
                        ? 'bg-red-600 text-white'
                        : 'bg-emerald-500 text-slate-950 font-black'
                    }`}
                  >
                    {app.name.split(' ')[0]}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-amber-300">
                    <Star className="w-3 h-3 fill-amber-300" />
                    {app.rating}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mt-2 group-hover:text-sky-300 transition-colors">
                  {app.name}
                </h3>
                <span className="text-[10px] text-sky-200/90 font-medium block">
                  {app.badge}
                </span>

                <p className="text-[11px] text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                  {app.tagline}
                </p>

                <div className="mt-3 pt-2 border-t border-white/10 space-y-1 text-[10px] text-slate-300">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-sky-400 shrink-0" />
                    <span>ETA: <strong className="text-white">{app.etaText}</strong></span>
                  </div>
                </div>
              </div>

              {/* Direct Booking Button */}
              <div className="space-y-1.5 pt-2">
                <a
                  href={app.directBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center group-hover:scale-[1.02]"
                >
                  <span>Book on {app.name.split(' ')[0]}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-700" />
                </a>

                <button
                  onClick={() => {
                    setModalApp(app);
                    setBookingConfirmed(false);
                  }}
                  className="w-full py-1.5 px-2 bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold rounded-lg transition-colors cursor-pointer text-center"
                >
                  Terminal Pickup Bay
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Multimodal Fare Calculator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1677D2]">
              <Calculator className="w-4 h-4" />
              <span>Multimodal Transit Fare Estimator</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-0.5">
              Compare transit modes from {selectedAirport} Airport
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">Trip Distance:</span>
            <input
              type="range"
              min={10}
              max={65}
              step={1}
              value={calcDistanceKm}
              onChange={(e) => setCalcDistanceKm(Number(e.target.value))}
              className="w-32 cursor-pointer accent-[#1677D2]"
            />
            <span className="font-mono text-xs font-bold text-slate-900 px-2 py-0.5 bg-slate-100 rounded">
              {calcDistanceKm} km
            </span>
          </div>
        </div>

        {/* Quick estimation comparison cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {/* Electric Coach */}
          <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>Electric Bus (Pushpak/Vayu)</span>
              <Bus className="w-4 h-4" />
            </div>
            <div className="text-xl font-extrabold text-emerald-900 font-mono tabular-nums">
              ₹{Math.min(300, Math.round(200 + calcDistanceKm * 2))}
            </div>
            <div className="text-[11px] text-slate-600">
              ~{Math.round(calcDistanceKm * 1.6)} mins · AC Coach
            </div>
          </div>

          {/* Metro Express */}
          <div className="p-3.5 bg-sky-50/70 border border-sky-200 rounded-xl space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-sky-800">
              <span>Airport Metro Express</span>
              <Train className="w-4 h-4" />
            </div>
            <div className="text-xl font-extrabold text-sky-900 font-mono tabular-nums">
              ₹{Math.min(60, Math.round(30 + calcDistanceKm * 1.2))}
            </div>
            <div className="text-[11px] text-slate-600">
              ~{Math.round(calcDistanceKm * 0.9)} mins · Traffic Free
            </div>
          </div>

          {/* App Cab */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>App Cab (Uber / Ola)</span>
              <Car className="w-4 h-4" />
            </div>
            <div className="text-xl font-extrabold text-slate-900 font-mono tabular-nums">
              ₹{Math.round(120 + calcDistanceKm * 17)}
            </div>
            <div className="text-[11px] text-slate-600">
              ~{Math.round(calcDistanceKm * 1.3)} mins · Doorstep
            </div>
          </div>

          {/* Prepaid Taxi */}
          <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-amber-800">
              <span>Prepaid Police Counter</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-xl font-extrabold text-amber-900 font-mono tabular-nums">
              ₹{Math.round(250 + calcDistanceKm * 18)}
            </div>
            <div className="text-[11px] text-slate-600">
              Official Police Receipt · No surge
            </div>
          </div>
        </div>
      </div>

      {/* Mobility Provider Options Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-xs text-slate-400">
            Loading transit providers for {selectedAirport}...
          </div>
        ) : options.length === 0 ? (
          <div className="col-span-full bg-white p-12 rounded-xl border border-slate-200 text-center text-xs text-slate-500">
            No transit records configured for this airport.
          </div>
        ) : (
          options.map((opt) => (
            <div
              key={opt.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-sky-300 transition-all"
            >
              <div>
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-bold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200 uppercase">
                    {opt.serviceType}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {opt.bookingMethod}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-2.5">
                  {opt.providerName}
                </h3>

                {/* Pickup Location */}
                <div className="mt-3 p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-xs text-slate-700 space-y-1">
                  <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1677D2]" />
                    <span>Pickup Zone:</span>
                  </div>
                  <p className="text-[11px] text-slate-600 pl-5 leading-relaxed">
                    {opt.pickupLocation}
                  </p>
                </div>

                {/* Highlights */}
                <div className="mt-3 space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Service Features
                  </div>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {opt.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#1677D2] font-bold">·</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* DIRECT TRAVELLING APPS BUTTONS FOR THIS CARD */}
              {opt.serviceType.includes('App-Based Cab') ? (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{opt.operatingHours}</span>
                    </span>
                    <span className="text-emerald-700 font-bold">Direct Booking Links</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="https://m.uber.com/ul/?action=setPickup&pickup=my_location"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-2.5 bg-black hover:bg-neutral-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                    >
                      <span>Book on Uber</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>

                    <a
                      href="https://book.olacabs.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-2.5 bg-[#FFDE00] hover:bg-yellow-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                    >
                      <span>Book on Ola</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <a
                      href="https://www.rapido.bike/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-[11px] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>Rapido Auto</span>
                      <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                    </a>

                    <a
                      href="https://www.makemytrip.com/cabs/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-[11px] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>MakeMyTrip Cabs</span>
                      <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                    </a>
                  </div>
                </div>
              ) : opt.serviceType === 'Prepaid Taxi' ? (
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{opt.operatingHours}</span>
                  </div>

                  <a
                    href={opt.contactPhone ? `tel:${opt.contactPhone}` : 'tel:+914066546370'}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Police Desk</span>
                  </a>
                </div>
              ) : (
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{opt.operatingHours}</span>
                  </div>

                  {opt.contactOrLink.startsWith('http') || opt.directBookingUrl ? (
                    <a
                      href={opt.directBookingUrl || opt.contactOrLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-[#071A33] hover:bg-[#1677D2] text-white font-semibold rounded-lg text-xs transition-colors flex items-center gap-1 shadow-xs"
                    >
                      <span>Book on Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-700 font-semibold text-[11px]">
                      {opt.contactOrLink}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* DIRECT RIDE BOOKING MODAL */}
      {modalApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#071A33] text-white flex items-center justify-center font-bold">
                  <Car className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {modalApp.name} Direct Travel
                  </h3>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {selectedAirport} Airport Terminal Pickup
                  </span>
                </div>
              </div>

              <button
                onClick={() => setModalApp(null)}
                className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {bookingConfirmed ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Direct Link Ready!
                </h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">
                  Your pickup terminal <strong>{passengerTerminal}</strong> is designated. Click below to launch {modalApp.name} with airport coordinates pre-selected.
                </p>
                <div className="pt-2 flex justify-center gap-2">
                  <a
                    href={modalApp.directBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#1677D2] hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5"
                  >
                    <span>Launch {modalApp.name} Now</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => setModalApp(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Service:</span>
                    <strong className="text-slate-900">{modalApp.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Pickup Location:</span>
                    <strong className="text-slate-900">{selectedAirport} App Cab Bay (Level C / Level 1)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Perks:</span>
                    <span className="text-emerald-700 font-semibold">{modalApp.badge}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Your Arrival Terminal:
                    </label>
                    <select
                      value={passengerTerminal}
                      onChange={(e) => setPassengerTerminal(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
                    >
                      <option>Terminal 1 (Domestic Arrivals)</option>
                      <option>Terminal 2 (Domestic & International)</option>
                      <option>Terminal 3 (International Arrivals)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Destination City / Area:
                    </label>
                    <input
                      type="text"
                      value={destinationAddress}
                      onChange={(e) => setDestinationAddress(e.target.value)}
                      placeholder="e.g. Hitec City, Connaught Place, MG Road..."
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
                    >
                    </input>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    onClick={() => setModalApp(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <a
                    href={modalApp.directBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setBookingConfirmed(true)}
                    className="px-4 py-2 bg-[#071A33] hover:bg-[#1677D2] text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Direct Book on {modalApp.name.split(' ')[0]}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
