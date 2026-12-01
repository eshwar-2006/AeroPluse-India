import React from 'react';
import {
  User,
  Bell,
  Plane,
  MessageSquare,
  ShieldCheck,
  LogOut,
  MapPin,
  Calendar,
  Settings,
  CheckCircle2,
} from 'lucide-react';
import { UserProfile } from '../types';

interface UserDashboardPageProps {
  user: UserProfile;
  onLogout: () => void;
  onNavigateTab: (tab: string) => void;
}

export const UserDashboardPage: React.FC<UserDashboardPageProps> = ({
  user,
  onLogout,
  onNavigateTab,
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#071A33] text-white flex items-center justify-center text-2xl font-bold shadow-md">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {user.name}
              </h1>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded ${
                  user.role === 'admin'
                    ? 'bg-amber-50 text-amber-800 border border-amber-200'
                    : 'bg-sky-50 text-[#1677D2] border border-sky-200'
                }`}
              >
                {user.role === 'admin' ? 'Administrator' : 'Traveler Member'}
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-3">
              <span>{user.email}</span>
              {user.phoneNumber && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{user.phoneNumber}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>Member since {user.createdAt}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user.role === 'admin' && (
            <button
              onClick={() => onNavigateTab('admin')}
              className="px-4 py-2 bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span>Admin Console</span>
            </button>
          )}
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Grid: Saved Routes + WhatsApp Subscription */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Saved Routes */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Plane className="w-4 h-4 text-[#1677D2]" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Saved Travel Corridors
              </h3>
            </div>
            <span className="text-xs text-slate-400">Quick Searches</span>
          </div>

          <div className="space-y-2.5">
            {user.savedRoutes.map((route, i) => (
              <div
                key={i}
                className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between"
              >
                <div className="flex items-center gap-2 font-mono font-bold text-sm text-slate-900">
                  <MapPin className="w-4 h-4 text-[#1677D2]" />
                  <span>{route}</span>
                </div>
                <button
                  onClick={() => onNavigateTab('flights')}
                  className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-[#1677D2] rounded-lg transition-colors cursor-pointer"
                >
                  Search Fares
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp & Alerts Integration Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                WhatsApp Delivery Status
              </h3>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              Active
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Your registered mobile number <strong>{user.phoneNumber || '+91 98480 12345'}</strong> is subscribed to automated WhatsApp Cloud price alerts and flight schedule notifications.
          </p>

          <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1.5 text-xs text-emerald-900">
            <div className="flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Opt-In Consent Verified</span>
            </div>
            <p className="text-[11px] text-slate-600">
              Message frequency is strictly bounded to when fares breach your target price thresholds.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={() => onNavigateTab('price-alerts')}
              className="text-xs font-semibold text-[#1677D2] hover:underline cursor-pointer"
            >
              Manage Price Alert Thresholds →
            </button>
            <button
              onClick={() => onNavigateTab('whatsapp-center')}
              className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
            >
              Configure WhatsApp Cloud →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
