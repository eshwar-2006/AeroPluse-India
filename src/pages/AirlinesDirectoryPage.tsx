import React, { useState } from 'react';
import {
  ArrowLeft,
  Search,
  ExternalLink,
  CheckCircle,
  Plane,
  Building2,
  ShieldCheck,
} from 'lucide-react';

interface AirlinesDirectoryPageProps {
  onBackToDashboard?: () => void;
  onNavigateTab?: (tab: string) => void;
}

interface AirlineRecord {
  id: string;
  name: string;
  legalName: string;
  type: 'Domestic' | 'International';
  code: string;
  primaryHubs: string;
  fleet: string;
  otp: string;
  avgFare: number;
  badgeBg: string;
  badgeText: string;
  officialUrl: string;
}

export const AirlinesDirectoryPage: React.FC<AirlinesDirectoryPageProps> = ({
  onBackToDashboard,
  onNavigateTab,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Domestic' | 'International'>('All');

  const airlines: AirlineRecord[] = [
    {
      id: '6E',
      name: 'IndiGo',
      legalName: 'InterGlobe Aviation',
      type: 'Domestic',
      code: '6E / IGO',
      primaryHubs: 'Delhi (DEL), Mumbai (BOM), Bengaluru (BLR)',
      fleet: '370 aircraft',
      otp: '88.4%',
      avgFare: 4820,
      badgeBg: 'bg-blue-600',
      badgeText: '6E',
      officialUrl: 'https://www.goindigo.in',
    },
    {
      id: 'AI',
      name: 'Air India',
      legalName: 'Air India Ltd',
      type: 'Domestic',
      code: 'AI / AIC',
      primaryHubs: 'Delhi (DEL), Mumbai (BOM)',
      fleet: '140 aircraft',
      otp: '82.1%',
      avgFare: 6150,
      badgeBg: 'bg-red-600',
      badgeText: 'AI',
      officialUrl: 'https://www.airindia.com',
    },
    {
      id: 'QP',
      name: 'Akasa Air',
      legalName: 'SNV Aviation',
      type: 'Domestic',
      code: 'QP / AKJ',
      primaryHubs: 'Mumbai (BOM), Bengaluru (BLR), Delhi (DEL)',
      fleet: '26 aircraft',
      otp: '86.9%',
      avgFare: 4650,
      badgeBg: 'bg-orange-500',
      badgeText: 'QP',
      officialUrl: 'https://www.akasaair.com',
    },
    {
      id: 'SG',
      name: 'SpiceJet',
      legalName: 'SpiceJet Limited',
      type: 'Domestic',
      code: 'SG / SEJ',
      primaryHubs: 'Delhi (DEL), Hyderabad (HYD)',
      fleet: '38 aircraft',
      otp: '74.2%',
      avgFare: 4320,
      badgeBg: 'bg-red-500',
      badgeText: 'SG',
      officialUrl: 'https://www.spicejet.com',
    },
    {
      id: 'IX',
      name: 'Air India Express',
      legalName: 'AIX Connect Pvt Ltd',
      type: 'Domestic',
      code: 'IX / AXB',
      primaryHubs: 'Kochi (COK), Kozhikode (CCJ), Delhi (DEL)',
      fleet: '85 aircraft',
      otp: '84.6%',
      avgFare: 4410,
      badgeBg: 'bg-amber-600',
      badgeText: 'IX',
      officialUrl: 'https://www.airindiaexpress.com',
    },
    {
      id: '9I',
      name: 'Alliance Air',
      legalName: 'AIAHL Government of India',
      type: 'Domestic',
      code: '9I / LLR',
      primaryHubs: 'Delhi (DEL), Kolkata (CCU), Hyderabad (HYD)',
      fleet: '21 aircraft',
      otp: '79.5%',
      avgFare: 3850,
      badgeBg: 'bg-cyan-700',
      badgeText: '9I',
      officialUrl: 'https://www.allianceair.in',
    },
    {
      id: 'S5',
      name: 'Star Air',
      legalName: 'Ghodawat Enterprises',
      type: 'Domestic',
      code: 'S5 / SDG',
      primaryHubs: 'Bengaluru (BLR), Belagavi (IXG)',
      fleet: '9 aircraft',
      otp: '85.0%',
      avgFare: 4100,
      badgeBg: 'bg-indigo-700',
      badgeText: 'S5',
      officialUrl: 'https://www.starair.in',
    },
    {
      id: 'EK',
      name: 'Emirates',
      legalName: 'The Emirates Group',
      type: 'International',
      code: 'EK / UAE',
      primaryHubs: 'Dubai (DXB)',
      fleet: '260 aircraft',
      otp: '89.2%',
      avgFare: 18450,
      badgeBg: 'bg-red-700',
      badgeText: 'EK',
      officialUrl: 'https://www.emirates.com',
    },
    {
      id: 'SQ',
      name: 'Singapore Airlines',
      legalName: 'SIA Group',
      type: 'International',
      code: 'SQ / SIA',
      primaryHubs: 'Singapore Changi (SIN)',
      fleet: '150 aircraft',
      otp: '91.4%',
      avgFare: 21900,
      badgeBg: 'bg-yellow-600',
      badgeText: 'SQ',
      officialUrl: 'https://www.singaporeair.com',
    },
  ];

  const filteredAirlines = airlines.filter((airline) => {
    const matchesSearch =
      airline.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      airline.legalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      airline.primaryHubs.toLowerCase().includes(searchQuery.toLowerCase()) ||
      airline.code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterType === 'All' || airline.type === filterType;

    return matchesSearch && matchesFilter;
  });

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
          AeroPulse India &gt; <span className="text-slate-600 font-medium">Indian & International Airlines Directory</span>
        </span>
      </div>

      {/* Header and Controls */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Airlines Directory
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              Verified Carriers
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Comprehensive directory of airlines operating across India with official booking gateways and fleet data.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search airline or hub..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
            {(['All', 'Domestic', 'International'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterType(tab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  filterType === tab
                    ? 'bg-white text-blue-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Airlines Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">AIRLINE</th>
                <th className="py-3 px-4">CODE</th>
                <th className="py-3 px-4">PRIMARY HUBS</th>
                <th className="py-3 px-4">FLEET</th>
                <th className="py-3 px-4">ON-TIME (OTP)</th>
                <th className="py-3 px-4">AVG FARE</th>
                <th className="py-3 px-4 text-right">OFFICIAL BOOKING</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredAirlines.map((airline) => (
                <tr key={airline.id} className="hover:bg-slate-50/70 transition-colors">
                  {/* Airline Name & Logo badge */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-lg ${airline.badgeBg} text-white flex items-center justify-center font-bold text-[11px] shrink-0 shadow-2xs`}
                      >
                        {airline.badgeText}
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-slate-900 block truncate">
                          {airline.name} <span className="font-normal text-slate-400 text-[11px]">({airline.legalName})</span>
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {airline.type} • India
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Code */}
                  <td className="py-3.5 px-4 font-mono font-medium text-slate-600">
                    {airline.code}
                  </td>

                  {/* Primary Hubs */}
                  <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate">
                    {airline.primaryHubs}
                  </td>

                  {/* Fleet */}
                  <td className="py-3.5 px-4 font-medium text-slate-800">
                    {airline.fleet}
                  </td>

                  {/* OTP */}
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold font-mono bg-emerald-50 px-2 py-0.5 rounded-full text-[11px]">
                      <CheckCircle className="w-3 h-3" />
                      {airline.otp}
                    </span>
                  </td>

                  {/* Avg Fare */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                    ₹ {airline.avgFare.toLocaleString('en-IN')}
                  </td>

                  {/* Action Link */}
                  <td className="py-3.5 px-4 text-right">
                    <a
                      href={airline.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold text-[11px] hover:bg-blue-700 transition-colors shadow-2xs"
                    >
                      <span>Book on Official Website</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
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
