import React, { useState } from 'react';
import {
  ArrowLeft,
  Sparkles,
  Plane,
  Building,
  UtensilsCrossed,
  CheckCircle,
  AlertTriangle,
  ChevronDown,
  ShieldCheck,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { SmartBudgetPlan } from '../types';

interface SmartBudgetAIPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const SmartBudgetAIPage: React.FC<SmartBudgetAIPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [origin, setOrigin] = useState('DEL');
  const [destination, setDestination] = useState('BOM');
  const [budgetInr, setBudgetInr] = useState<number>(35000);
  const [travelers, setTravelers] = useState<number>(2);
  const [durationDays, setDurationDays] = useState('4 Days / 3 Nights');
  const [departureDate, setDepartureDate] = useState('2026-10-22');
  const [journeyType, setJourneyType] = useState('Round Trip');
  const [hotelTier, setHotelTier] = useState('Standard 3-4 Star');
  const [isOptimizing, setIsOptimizing] = useState(false);

  // Dynamic calculations based on user inputs
  const calculatePlans = (): SmartBudgetPlan[] => {
    const flightMultiplier = journeyType === 'Round Trip' ? 2 : 1;
    const nights = 3;

    // Plan 1: Saver
    const saverFlightFare = 2890 * flightMultiplier * travelers;
    const saverHotelPerNight = 3200;
    const saverTotalHotel = saverHotelPerNight * nights;
    const saverDining = 1200 * travelers * 4;
    const saverLocal = 800 * 4;
    const saverTotal = saverFlightFare + saverTotalHotel + saverDining + saverLocal;

    // Plan 2: Balanced
    const balancedFlightFare = 4120 * flightMultiplier * travelers;
    const balancedHotelPerNight = 5800;
    const balancedTotalHotel = balancedHotelPerNight * nights;
    const balancedDining = 2200 * travelers * 4;
    const balancedLocal = 1400 * 4;
    const balancedTotal = balancedFlightFare + balancedTotalHotel + balancedDining + balancedLocal;

    // Plan 3: Premium
    const premFlightFare = 6150 * flightMultiplier * travelers;
    const premHotelPerNight = 10500;
    const premTotalHotel = premHotelPerNight * nights;
    const premDining = 3500 * travelers * 4;
    const premLocal = 2500 * 4;
    const premTotal = premFlightFare + premTotalHotel + premDining + premLocal;

    return [
      {
        tierName: 'Pocket-Friendly Saver',
        totalCostInr: saverTotal,
        budgetDeltaInr: budgetInr - saverTotal,
        isRecommended: false,
        flightOption: {
          airline: 'Akasa Air / SpiceJet',
          flightNumber: 'QP-1304',
          fareInr: saverFlightFare,
          stops: 'Direct (Early Morning / Late Night)',
        },
        hotelOption: {
          name: 'Ibis Aerocity / Transit Haven',
          stars: 3,
          distanceKm: 3.2,
          costPerNightInr: saverHotelPerNight,
          totalHotelCostInr: saverTotalHotel,
        },
        diningEstimateInr: saverDining,
        localTransportEstimateInr: saverLocal,
        keyPerks: [
          'Guaranteed lowest airfare bucket',
          'Free airport shuttle transfer',
          'Complimentary express breakfast',
        ],
      },
      {
        tierName: 'Balanced Smart Value',
        totalCostInr: balancedTotal,
        budgetDeltaInr: budgetInr - balancedTotal,
        isRecommended: true,
        flightOption: {
          airline: 'IndiGo Prime Non-stop',
          flightNumber: '6E-2045',
          fareInr: balancedFlightFare,
          stops: 'Prime Slot (09:00 AM Departure)',
        },
        hotelOption: {
          name: 'Holiday Inn / Novotel Airport',
          stars: 4,
          distanceKm: 2.1,
          costPerNightInr: balancedHotelPerNight,
          totalHotelCostInr: balancedTotalHotel,
        },
        diningEstimateInr: balancedDining,
        localTransportEstimateInr: balancedLocal,
        keyPerks: [
          'On-time prime slot departure flight',
          '4-Star hotel with swimming pool & gym',
          'Complimentary dinner voucher included',
        ],
      },
      {
        tierName: 'Premium Comfort Experience',
        totalCostInr: premTotal,
        budgetDeltaInr: budgetInr - premTotal,
        isRecommended: false,
        flightOption: {
          airline: 'Air India Full Service',
          flightNumber: 'AI-806',
          fareInr: premFlightFare,
          stops: 'Business/Flex Economy with Lounge',
        },
        hotelOption: {
          name: 'JW Marriott / The Leela Luxury',
          stars: 5,
          distanceKm: 1.4,
          costPerNightInr: premHotelPerNight,
          totalHotelCostInr: premTotalHotel,
        },
        diningEstimateInr: premDining,
        localTransportEstimateInr: premLocal,
        keyPerks: [
          'Complimentary hot gourmet meals & 25kg luggage',
          'Luxury 5-Star suite with soundproof windows',
          'Private chauffeur for all 4 days',
        ],
      },
    ];
  };

  const plans = calculatePlans();
  const balancedPlan = plans[1];
  const isOverBudget = balancedPlan.totalCostInr > budgetInr;
  const budgetDiff = Math.abs(balancedPlan.totalCostInr - budgetInr);

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => setIsOptimizing(false), 500);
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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Smart Budget AI Travel Assistant</span>
        </span>
      </div>

      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            AI Budget-Friendly Travel Recommender
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-purple-600" />
            <span>Smart Optimizer</span>
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
          Combines verified airfares, vetted hotels within 5 km, and local dining to build 3 side-by-side plans matched to your exact spending budget.
        </p>
      </div>

      {/* Interactive Form Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        {/* Row 1: Origin, Destination, Budget, Travelers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              From (Origin)
            </label>
            <div className="relative">
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="DEL">Delhi (DEL)</option>
                <option value="BOM">Mumbai (BOM)</option>
                <option value="BLR">Bengaluru (BLR)</option>
                <option value="HYD">Hyderabad (HYD)</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              To (Destination)
            </label>
            <div className="relative">
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="BOM">Mumbai (BOM)</option>
                <option value="DEL">Delhi (DEL)</option>
                <option value="GOI">Goa (GOI)</option>
                <option value="BLR">Bengaluru (BLR)</option>
                <option value="JAI">Jaipur (JAI)</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Total Budget (INR ₹)
            </label>
            <input
              type="number"
              step="1000"
              value={budgetInr}
              onChange={(e) => setBudgetInr(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Travelers
            </label>
            <div className="relative">
              <select
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value={1}>1 Solo Traveler</option>
                <option value={2}>2 Travelers (Couple/Friends)</option>
                <option value={3}>3 Travelers (Small Family)</option>
                <option value={4}>4 Travelers (Family/Group)</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Row 2: Duration, Date, Flight type, Hotel tier */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Trip Duration (Days)
            </label>
            <div className="relative">
              <select
                value={durationDays}
                onChange={(e) => setDurationDays(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="3 Days / 2 Nights">3 Days / 2 Nights</option>
                <option value="4 Days / 3 Nights">4 Days / 3 Nights</option>
                <option value="5 Days / 4 Nights">5 Days / 4 Nights</option>
                <option value="7 Days / 6 Nights">7 Days / 6 Nights</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Departure Date
            </label>
            <input
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Flight Journey
            </label>
            <div className="relative">
              <select
                value={journeyType}
                onChange={(e) => setJourneyType(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="Round Trip">Round Trip (Both ways included)</option>
                <option value="One Way">One Way Only</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Hotel Tier (Within 5km)
            </label>
            <div className="relative">
              <select
                value={hotelTier}
                onChange={(e) => setHotelTier(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="Budget Transit">Budget Transit Hotel (2-3 Star)</option>
                <option value="Standard 3-4 Star">Standard 3-4 Star</option>
                <option value="Luxury 5-Star">Luxury 5-Star Resort / Aerocity</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={handleOptimize}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-purple-500/20 cursor-pointer transition-all hover:scale-[1.01]"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isOptimizing ? 'Recalculating...' : 'Optimize Budget Plans'}</span>
          </button>
        </div>
      </div>

      {/* Intelligence Summary Banner */}
      <div className="bg-purple-50/80 border border-purple-200 rounded-2xl p-5 flex items-start gap-4">
        <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 mt-0.5">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-purple-900">
            Smart Travel Intelligence Summary
          </h3>
          <p className="text-xs text-purple-800 mt-1 leading-relaxed">
            For {travelers} traveler{travelers > 1 ? 's' : ''} visiting {destination} from {origin} for {durationDays}: The &ldquo;Balanced Smart Value&rdquo; delivers optimal value at an estimated total of <span className="font-bold">₹ {balancedPlan.totalCostInr.toLocaleString('en-IN')}</span>. {isOverBudget ? `This is ₹ ${budgetDiff.toLocaleString('en-IN')} over your budget. You can choose the Pocket-Friendly Saver plan or adjust hotel tiers to fit your target.` : `This fits comfortably within your budget with ₹ ${budgetDiff.toLocaleString('en-IN')} to spare!`}
          </p>
        </div>
      </div>

      {/* 3 Side-by-side Plans Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isDeficit = plan.budgetDeltaInr < 0;
          return (
            <div
              key={plan.tierName}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-all ${
                plan.isRecommended
                  ? 'bg-white border-purple-300 shadow-md ring-2 ring-purple-500/20'
                  : 'bg-white border-slate-200/80 shadow-2xs'
              }`}
            >
              <div>
                {/* Plan Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {plan.tierName}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {plan.tierName === 'Pocket-Friendly Saver'
                        ? 'Maximum Savings'
                        : plan.tierName === 'Balanced Smart Value'
                        ? 'Best Value Recommendation'
                        : 'Luxury & Convenience'}
                    </p>
                  </div>
                  {plan.isRecommended && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                      Top Pick
                    </span>
                  )}
                </div>

                {/* Total Cost & Budget Delta */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-extrabold text-slate-900 font-mono">
                      ₹ {plan.totalCostInr.toLocaleString('en-IN')}
                    </span>
                    <span
                      className={`text-xs font-semibold flex items-center gap-1 ${
                        isDeficit ? 'text-red-500' : 'text-emerald-600'
                      }`}
                    >
                      {isDeficit ? (
                        <>
                          <AlertTriangle className="w-3 h-3" />
                          <span>Deficit: -₹ {Math.abs(plan.budgetDeltaInr).toLocaleString('en-IN')}</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-3 h-3" />
                          <span>Surplus: +₹ {plan.budgetDeltaInr.toLocaleString('en-IN')}</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {/* Component Breakdown */}
                <div className="mt-5 space-y-3 text-xs">
                  {/* Flight */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between font-semibold text-slate-800">
                      <div className="flex items-center gap-1.5">
                        <Plane className="w-3.5 h-3.5 text-blue-600" />
                        <span>{plan.flightOption.airline}</span>
                      </div>
                      <span className="font-mono">₹ {plan.flightOption.fareInr.toLocaleString('en-IN')}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      {plan.flightOption.flightNumber} • {plan.flightOption.stops}
                    </span>
                  </div>

                  {/* Hotel */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between font-semibold text-slate-800">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-purple-600" />
                        <span>{plan.hotelOption.name}</span>
                      </div>
                      <span className="font-mono">₹ {plan.hotelOption.totalHotelCostInr.toLocaleString('en-IN')}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      {plan.hotelOption.stars}★ • {plan.hotelOption.distanceKm} km from terminal • ₹ {plan.hotelOption.costPerNightInr}/night
                    </span>
                  </div>

                  {/* Dining & Transport */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1.5">
                        <UtensilsCrossed className="w-3.5 h-3.5 text-amber-600" />
                        <span>Food & Dining Estimate:</span>
                      </span>
                      <span className="font-mono font-medium">₹ {plan.diningEstimateInr.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Airport Cabs & Mobility:</span>
                      <span className="font-mono font-medium">₹ {plan.localTransportEstimateInr.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Perks list */}
                  <div className="space-y-1 pt-1">
                    {plan.keyPerks.map((perk, i) => (
                      <p key={i} className="text-[11px] text-slate-600 flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>{perk}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => alert(`Saved '${plan.tierName}' to your travel itinerary workspace!`)}
                  className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    plan.isRecommended
                      ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Book This Plan
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
