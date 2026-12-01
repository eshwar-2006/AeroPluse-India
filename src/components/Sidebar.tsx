import React from 'react';
import {
  Home,
  Activity,
  Award,
  Search,
  ArrowLeftRight,
  Plane,
  MapPin,
  TrendingUp,
  History,
  Palmtree,
  UtensilsCrossed,
  Sparkles,
  Bell,
  Bookmark,
  Clock,
  Shield,
  Smartphone,
  Landmark,
  Bus,
  MessageSquare,
  BookOpen,
} from 'lucide-react';
import { UserProfile } from '../types';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  currentUser: UserProfile | null;
  onOpenUserModal?: () => void;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  currentUser,
  className = '',
}) => {
  const mainNavItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'live-index', label: 'Live Airfare Index', icon: Activity },
    { id: 'verified-rafi', label: 'Verified RAFI', icon: Award },
    { id: 'search-flights', label: 'Search Flights', icon: Search },
    { id: 'route-analysis', label: 'Route Analysis', icon: ArrowLeftRight },
    { id: 'airlines', label: 'Airlines', icon: Plane },
    { id: 'airports', label: 'Airports', icon: MapPin },
    { id: 'trends', label: 'Trends & Insights', icon: TrendingUp },
    { id: 'historical', label: 'Historical Data', icon: History },
  ];

  const featureItems = [
    { id: 'holiday-packages', label: 'Holiday Packages', icon: Palmtree, badge: 'NEW' },
    { id: 'nearby-5km', label: 'Nearby 5km (Hotels & Food)', icon: UtensilsCrossed, badge: 'NEW' },
    { id: 'smart-budget-ai', label: 'Smart Budget AI', icon: Sparkles, badge: 'NEW' },
    { id: 'price-alerts', label: 'Price Alerts', icon: Bell },
  ];

  const workspaceItems = [
    { id: 'saved-trips', label: 'Saved Trips', icon: Bookmark },
    { id: 'search-history', label: 'Search History', icon: Clock },
  ];

  const discoveryItems = [
    { id: 'temple-explorer', label: 'Temple Discovery', icon: Landmark },
    { id: 'local-mobility', label: 'Local Mobility', icon: Bus },
    { id: 'whatsapp-center', label: 'WhatsApp Alerts', icon: MessageSquare },
    { id: 'methodology', label: 'Methodology & Model', icon: BookOpen },
  ];

  const adminItems = [
    { id: 'admin', label: 'Admin Dashboard', icon: Shield },
  ];

  return (
    <aside
      className={`w-64 bg-[#0A192F] text-slate-300 flex flex-col border-r border-[#1B2D4A] select-none h-screen sticky top-0 shrink-0 z-30 ${className}`}
    >
      {/* Brand Header */}
      <div className="p-3.5 flex items-center gap-3 border-b border-[#1B2D4A] bg-[#0A192F]">
        <img
          src="/assets/aistudio/image_89e5813e.png"
          alt="AeroPulse India"
          className="h-10 w-auto object-contain bg-white rounded-lg p-1 shrink-0 shadow-xs"
        />
        <div className="flex flex-col min-w-0">
          <span className="font-extrabold text-white text-base tracking-tight leading-tight truncate">
            AeroPulse India
          </span>
          <span className="text-[10px] text-sky-400 font-medium truncate">
            Your Journey. Smarter. Every Mile.
          </span>
        </div>
      </div>

      {/* Navigation Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4 text-xs font-medium scrollbar-thin scrollbar-thumb-slate-700">
        {/* Main Navigation */}
        <div className="space-y-1">
          {mainNavItems.map((item) => {
            const isActive = currentTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-600/30'
                    : 'text-slate-300 hover:bg-[#132847] hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Feature Modules */}
        <div className="space-y-1 pt-1 border-t border-[#1B2D4A]">
          {featureItems.map((item) => {
            const isActive = currentTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-600/30'
                    : 'text-slate-300 hover:bg-[#132847] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-blue-500/30 text-blue-300 border border-blue-400/30 uppercase tracking-wider">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Workspace */}
        <div className="space-y-1 pt-2 border-t border-[#1B2D4A]">
          <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            My Travel Workspace
          </div>
          {workspaceItems.map((item) => {
            const isActive = currentTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-600/30'
                    : 'text-slate-300 hover:bg-[#132847] hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Discovery & Mobility */}
        <div className="space-y-1 pt-2 border-t border-[#1B2D4A]">
          <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Discovery & Mobility
          </div>
          {discoveryItems.map((item) => {
            const isActive = currentTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-600/30'
                    : 'text-slate-300 hover:bg-[#132847] hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Admin Section */}
        <div className="space-y-1 pt-2 border-t border-[#1B2D4A]">
          <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Admin
          </div>
          {adminItems.map((item) => {
            const isActive = currentTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB] text-white font-semibold shadow-md shadow-blue-600/30'
                    : 'text-slate-300 hover:bg-[#132847] hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile App View Trigger */}
        <div className="pt-2">
          <button
            onClick={() => onSelectTab('mobile-app-preview')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-all border border-blue-500/20 cursor-pointer ${
              currentTab === 'mobile-app-preview'
                ? 'bg-blue-600/20 text-blue-400 border-blue-500/50'
                : 'text-slate-300 hover:bg-[#132847] hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2.5 truncate">
              <Smartphone className="w-4 h-4 text-blue-400 shrink-0" />
              <span className="truncate text-xs">Mobile App View</span>
            </div>
            <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-indigo-500/30 text-indigo-300 uppercase">
              APP
            </span>
          </button>
        </div>
      </div>

      {/* Footer Profile & Live Status */}
      <div className="p-3 border-t border-[#1B2D4A] bg-[#071324] space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
              {currentUser?.name?.charAt(0) || 'K'}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-medium text-white truncate">
                {currentUser?.name || 'Kathroth Eeshwar'}
              </span>
              <span className="text-[10px] text-slate-400 truncate">
                {currentUser?.role === 'admin' ? 'Admin' : 'Traveler'}
              </span>
            </div>
          </div>
          <button
            onClick={() => onSelectTab('account')}
            className="text-[11px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
          >
            Manage
          </button>
        </div>

        <div className="flex items-center gap-2 pt-1 border-t border-slate-800 text-[10px] text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>LIVE • Updated: 12:20 pm</span>
        </div>
      </div>
    </aside>
  );
};
