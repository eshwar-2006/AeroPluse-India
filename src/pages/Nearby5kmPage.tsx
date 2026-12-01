import React, { useState } from 'react';
import {
  ArrowLeft,
  Navigation,
  Compass,
  Star,
  ExternalLink,
  ChevronDown,
  Building,
  UtensilsCrossed,
  MapPin,
  Sparkles,
  ShoppingBag,
  Bus,
  Train,
  Clock,
  ShieldCheck,
  Check,
  Award,
  Layers,
  X,
} from 'lucide-react';
import { NEARBY_PLACES_5KM, AIRPORT_AREA_SPECIALTIES } from '../data/mockData';
import { NearbyPlace, AreaSpecialty } from '../types';

interface Nearby5kmPageProps {
  initialAirportCode?: string;
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const Nearby5kmPage: React.FC<Nearby5kmPageProps> = ({
  initialAirportCode = 'DEL',
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [selectedAirport, setSelectedAirport] = useState(initialAirportCode);
  const [activeViewMode, setActiveViewMode] = useState<'nearby_5km' | 'area_speciality'>('nearby_5km');
  const [filterType, setFilterType] = useState<'all' | 'hotel' | 'restaurant'>('all');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [modalPlace, setModalPlace] = useState<NearbyPlace | null>(null);

  const airportOptions = [
    { code: 'DEL', name: 'Delhi (DEL) — Indira Gandhi International' },
    { code: 'BOM', name: 'Mumbai (BOM) — Chhatrapati Shivaji Maharaj' },
    { code: 'HYD', name: 'Hyderabad (HYD) — Rajiv Gandhi International' },
    { code: 'BLR', name: 'Bengaluru (BLR) — Kempegowda International' },
    { code: 'VNS', name: 'Varanasi (VNS) — Lal Bahadur Shastri' },
  ];

  // Filter places for selected airport
  const placesForAirport: NearbyPlace[] = NEARBY_PLACES_5KM.filter(
    (p) => p.airportCode === selectedAirport
  );

  const hotelCount = placesForAirport.filter((p) => p.type === 'hotel').length;
  const restaurantCount = placesForAirport.filter((p) => p.type === 'restaurant').length;

  const filteredPlaces = placesForAirport.filter((place) => {
    const matchesType = filterType === 'all' || place.type === filterType;
    const matchesCuisine =
      selectedCuisine === 'All' ||
      place.cuisineOrCategory.toLowerCase().includes(selectedCuisine.toLowerCase()) ||
      (place.tags && place.tags.some((t) => t.toLowerCase().includes(selectedCuisine.toLowerCase())));
    return matchesType && matchesCuisine;
  });

  // Current airport area specialty
  const areaSpecialty: AreaSpecialty | undefined =
    AIRPORT_AREA_SPECIALTIES.find((a) => a.airportCode === selectedAirport) ||
    AIRPORT_AREA_SPECIALTIES[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <button
          onClick={onBackToDashboard || (() => window.history.back())}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </button>
        <span className="text-[11px] text-slate-400">
          AeroPulse India &gt;{' '}
          <span className="text-slate-600 font-medium">
            Nearby 5km (Hotels & Food) & Area Speciality
          </span>
        </span>
      </div>

      {/* Main Header & Airport Switcher */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Nearby 5km (Hotels & Food)
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Strict 5.0 km Runway Perimeter
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Verified premium hotels, fine dining, and local regional specialties right outside your terminal runway.
          </p>
        </div>

        {/* Airport Switcher Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative">
            <select
              value={selectedAirport}
              onChange={(e) => setSelectedAirport(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-300 rounded-xl pl-3.5 pr-9 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 transition-all cursor-pointer shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {airportOptions.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* High-level Mode Switcher Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveViewMode('nearby_5km')}
          className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeViewMode === 'nearby_5km'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Hotels & Dining (5km Perimeter)</span>
        </button>

        <button
          onClick={() => setActiveViewMode('area_speciality')}
          className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeViewMode === 'area_speciality'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>After Departure: Area Speciality Section</span>
        </button>
      </div>

      {/* VIEW 1: NEARBY 5KM (Matching reference screenshot image_5e458068.png pixel-for-pixel) */}
      {activeViewMode === 'nearby_5km' && (
        <div className="space-y-6">
          {/* Top Filter Pills and Dietary Dropdown matching image_5e458068.png */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Filter pills: All within 5 km (6), Hotels Only (3), Restaurants Only (3) */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filterType === 'all'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                All within 5 km ({placesForAirport.length})
              </button>
              <button
                onClick={() => setFilterType('hotel')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filterType === 'hotel'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Hotels Only ({hotelCount})
              </button>
              <button
                onClick={() => setFilterType('restaurant')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filterType === 'restaurant'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Restaurants Only ({restaurantCount})
              </button>
            </div>

            {/* Dietary Dropdown matching image_5e458068.png right side */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-xs text-slate-500 font-medium">Dietary:</span>
              <div className="relative">
                <select
                  value={selectedCuisine}
                  onChange={(e) => setSelectedCuisine(e.target.value)}
                  className="appearance-none bg-white border border-slate-200 rounded-xl pl-3 pr-8 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-600 cursor-pointer shadow-2xs"
                >
                  <option value="All">All Cuisines</option>
                  <option value="Pure Veg">Pure Vegetarian</option>
                  <option value="Vegan Friendly">Vegan Friendly</option>
                  <option value="Pan-Asian">Pan-Asian</option>
                  <option value="North">North Indian</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* 6 Cards Grid (Exact visual match to image_5e458068.png) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlaces.map((place) => {
              const isHotel = place.type === 'hotel';

              return (
                <div
                  key={place.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  {/* Card Image Area with Overlaid Badges and Price Pill */}
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={place.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'}
                      alt={place.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />

                    {/* Top Left Badges: HOTEL (purple) or RESTAURANT (orange) */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-black tracking-wider uppercase text-white shadow-xs ${
                          isHotel ? 'bg-[#9333EA]' : 'bg-[#EA580C]'
                        }`}
                      >
                        {isHotel ? 'HOTEL' : 'RESTAURANT'}
                      </span>
                    </div>

                    {/* Top Right Distance Badge: e.g. "● 2.06 km from runway" */}
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/75 backdrop-blur-md text-white shadow-xs flex items-center gap-1.5 font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        {place.distanceKm} km from runway
                      </span>
                    </div>

                    {/* Bottom Right Price Badge: e.g. "₹ 6,800 / night" */}
                    <div className="absolute bottom-3 right-3">
                      <span className="px-3 py-1 rounded-lg text-xs font-extrabold bg-white/95 text-slate-900 shadow-sm font-mono tabular-nums">
                        {place.priceEstimate}
                      </span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      {/* Name & Star Rating */}
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-slate-900 leading-snug">
                          {place.name}
                        </h3>
                        <div className="flex items-center gap-1 font-bold text-xs text-amber-500 shrink-0 mt-0.5">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{place.rating}</span>
                        </div>
                      </div>

                      {/* Subtitle */}
                      <p className="text-xs text-slate-500 font-medium mt-1">
                        {place.subtitle || place.cuisineOrCategory}
                      </p>

                      {/* Address */}
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                        {place.address}
                      </p>

                      {/* Tag Chips matching image_5e458068.png */}
                      {place.tags && place.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {place.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-slate-50 border border-slate-200/80 text-slate-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons: Get Directions (outline) + Official Booking / Menu & Reserve (solid blue) */}
                    <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => setModalPlace(place)}
                        className="flex-1 py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Navigation className="w-3.5 h-3.5 text-slate-500" />
                        <span>Get Directions</span>
                      </button>

                      <button
                        onClick={() => setModalPlace(place)}
                        className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-2xs flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span>{isHotel ? 'Official Booking' : 'Menu & Reserve'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: AFTER DEPARTURE FROM THE AIRPORT THAT AREA SPECIALITY SECTION (User explicitly requested) */}
      {activeViewMode === 'area_speciality' && areaSpecialty && (
        <div className="space-y-6 animate-in fade-in">
          {/* Hero Banner for the City Specialty */}
          <div className="bg-gradient-to-r from-[#0A192F] to-[#1E3A8A] text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
            <div className="max-w-2xl space-y-2 relative z-10">
              <span className="px-3 py-1 bg-sky-500/20 text-sky-300 border border-sky-400/30 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
                Post-Departure & Arrival Area Speciality Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {areaSpecialty.cityName}
              </h2>
              <p className="text-xs sm:text-sm text-sky-100 font-medium leading-relaxed">
                {areaSpecialty.heroTagline}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Culinary Delicacies */}
            <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4 text-amber-600" />
                  <h3 className="text-base font-bold text-slate-900">
                    Iconic Culinary Delicacies & Street Icons
                  </h3>
                </div>
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full">
                  Must-Taste
                </span>
              </div>

              <div className="space-y-4">
                {areaSpecialty.culinaryDelicacies.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/70 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                      {item.mustTry && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-extrabold rounded-md uppercase">
                          Local Legend
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                    <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200">
                      <strong>Legendary Spots:</strong> {item.famousSpots}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Local Handicrafts & Souvenirs */}
            <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-purple-600" />
                  <h3 className="text-base font-bold text-slate-900">
                    GI-Tagged Crafts, Souvenirs & Heritage Bazaars
                  </h3>
                </div>
                <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full">
                  Certified Authentic
                </span>
              </div>

              <div className="space-y-4">
                {areaSpecialty.localHandicraftsAndSouvenirs.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-purple-50/30 border border-purple-100 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">{item.item}</h4>
                      {item.giTagged && (
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-bold rounded-md flex items-center gap-1">
                          <Award className="w-3 h-3" /> GI-Tagged
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                    <div className="text-[11px] text-slate-500 pt-1 border-t border-purple-100">
                      <strong>Recommended Market:</strong> {item.recommendedMarket}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Departure Transit & Layover Cloakroom Guide */}
            <div className="lg:col-span-12 bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <Train className="w-4 h-4 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Airport Departure & Transit Logistical Guide ({selectedAirport})
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Metro / Express Rail
                  </span>
                  <p className="text-slate-700 leading-relaxed">
                    {areaSpecialty.departureTransitGuide.metroConnectivity}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    App Cab & Rideshare Bay
                  </span>
                  <p className="text-slate-700 leading-relaxed">
                    {areaSpecialty.departureTransitGuide.appCabZone}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Prepaid City Taxi Rates
                  </span>
                  <p className="text-slate-700 leading-relaxed">
                    {areaSpecialty.departureTransitGuide.prepaidTaxiFareEstimate}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Inter-Terminal Transit
                  </span>
                  <p className="text-slate-700 leading-relaxed">
                    {areaSpecialty.departureTransitGuide.interTerminalTransit}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Left-Luggage Cloakroom
                  </span>
                  <p className="text-slate-700 leading-relaxed">
                    {areaSpecialty.departureTransitGuide.cloakroomLuggageFacility}
                  </p>
                </div>

                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
                    Local Rush-Hour Advice
                  </span>
                  <p className="text-amber-900 leading-relaxed">
                    {areaSpecialty.departureTransitGuide.insiderAdvice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Details & Direct Booking / Directions Modal */}
      {modalPlace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Direct Booking & Directions</span>
              </div>
              <button
                onClick={() => setModalPlace(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-slate-900">{modalPlace.name}</h3>
              <p className="text-xs text-slate-500 font-medium mt-1">{modalPlace.subtitle}</p>
              <p className="text-xs text-slate-600 mt-2">{modalPlace.address}</p>

              <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Distance</span>
                  <p className="font-extrabold text-slate-800">{modalPlace.distanceKm} km from runway</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Expected Tariff</span>
                  <p className="text-base font-extrabold text-blue-600 font-mono">{modalPlace.priceEstimate}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(modalPlace.name + ' ' + modalPlace.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setModalPlace(null)}
                className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-center"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>

              <a
                href={modalPlace.bookingUrl || 'https://www.marriott.com'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setModalPlace(null)}
                className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-center"
              >
                <span>Direct Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
