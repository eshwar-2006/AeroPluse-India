import React, { useState } from 'react';
import {
  RotateCw,
  Smartphone,
  Bell,
  CheckCircle2,
  LogOut,
  ChevronDown,
  Menu,
  FolderGit2,
} from 'lucide-react';
import { UserProfile } from '../types';

interface TopBarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onLogout?: () => void;
  onRefreshData?: () => void;
  onToggleMobileSidebar?: () => void;
  onOpenGitHubModal?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentTab,
  onSelectTab,
  currentUser,
  onOpenAuth,
  onLogout,
  onRefreshData,
  onToggleMobileSidebar,
  onOpenGitHubModal,
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const notifications = [
    { id: 1, title: 'Fare Drop Alert: BLR → GOI', desc: 'Dropped to ₹2,950 (Below target ₹3,200)', time: '5m ago', unread: true },
    { id: 2, title: 'Ingestion Completed', desc: 'Added 84 new fare records across DEL-BOM', time: '14m ago', unread: false },
    { id: 3, title: 'RAFI Benchmark Updated', desc: 'National Index adjusted to 96.71 (+0.09)', time: '1h ago', unread: false },
  ];

  const handleRefreshClick = () => {
    setIsRefreshing(true);
    if (onRefreshData) onRefreshData();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between">
      {/* Left side: Mobile menu toggle + Live Data badge */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
          title="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Brand logo on mobile */}
        <div className="lg:hidden flex items-center gap-2">
          <img
            src="/assets/aistudio/image_89e5813e.png"
            alt="AeroPulse India"
            className="h-7 w-auto object-contain"
          />
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-semibold text-slate-800">LIVE DATA</span>
          <span className="text-slate-400">—</span>
          <span className="text-slate-500">12:20 pm</span>
          <button
            onClick={handleRefreshClick}
            className="ml-1 text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
            title="Refresh Live Data"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
          </button>
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        {/* Mobile App Preview button */}
        <button
          onClick={() =>
            onSelectTab(currentTab === 'mobile-app-preview' ? 'home' : 'mobile-app-preview')
          }
          className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
            currentTab === 'mobile-app-preview'
              ? 'bg-blue-50 border-blue-300 text-blue-700'
              : 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 text-blue-600" />
          <span>{currentTab === 'mobile-app-preview' ? 'Desktop View' : 'Mobile App Preview'}</span>
        </button>

        {/* GitHub Integration button */}
        <button
          onClick={onOpenGitHubModal}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-all shadow-2xs cursor-pointer"
          title="Connect to GitHub Repository"
        >
          <FolderGit2 className="w-3.5 h-3.5 text-slate-900" />
          <span>GitHub</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setUserMenuOpen(false);
            }}
            className="relative p-2 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                <span className="font-semibold text-xs text-slate-900">Notifications</span>
                <span className="text-[10px] text-blue-600 font-medium">Mark all read</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <p className="text-xs font-medium text-slate-900">{n.title}</p>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Capsule */}
        <div className="relative">
          <button
            onClick={() => {
              setUserMenuOpen(!userMenuOpen);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold ring-2 ring-blue-100">
              {currentUser?.name?.charAt(0) || 'K'}
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-800 leading-tight">
                {currentUser?.name || 'Kathroth Eeshwar'}
              </span>
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-500 font-medium">
                  {currentUser?.role === 'admin' ? 'Admin' : 'Traveler'}
                </span>
                <CheckCircle2 className="w-2.5 h-2.5 text-blue-500 fill-blue-50" />
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">{currentUser?.name || 'Kathroth Eeshwar'}</p>
                <p className="text-[11px] text-slate-500 truncate">{currentUser?.email || 'admin@aeropulse.in'}</p>
              </div>
              <button
                onClick={() => {
                  onSelectTab('account');
                  setUserMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center justify-between"
              >
                <span>Account Settings</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded font-semibold">
                  {currentUser?.role === 'admin' ? 'Admin' : 'Member'}
                </span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('saved-trips');
                  setUserMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
              >
                Saved Trips & Itineraries
              </button>
              <button
                onClick={() => {
                  onSelectTab('price-alerts');
                  setUserMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
              >
                Active Price Alerts
              </button>
              <div className="border-t border-slate-100 mt-1 pt-1">
                <button
                  onClick={() => {
                    if (onLogout) {
                      onLogout();
                    } else {
                      onOpenAuth();
                    }
                    setUserMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
