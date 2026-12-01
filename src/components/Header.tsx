import React, { useState } from 'react';
import {
  Plane,
  TrendingUp,
  BarChart3,
  Landmark,
  Compass,
  Sparkles,
  User,
  ChevronDown,
  Menu,
  X,
  Bell,
  Radio,
  FileSpreadsheet,
  Bus,
  ShoppingBag,
  MessageSquare,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onOpenChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  currentUser,
  onOpenAuth,
  onOpenChat,
}) => {
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryNav = [
    { id: 'flights', label: 'Flights' },
    { id: 'airfare-index', label: 'Airfare Index' },
    { id: 'airfare-analytics', label: 'Analytics' },
    { id: 'temple-explorer', label: 'Temples' },
    { id: 'explore-india', label: 'Explore India' },
  ];

  const toolsNav = [
    { id: 'predictions', label: 'AI Price Forecast', icon: Sparkles, desc: 'ML trend forecasting' },
    { id: 'flight-status', label: 'Flight Status', icon: Radio, desc: 'Live departure & gate radar' },
    { id: 'price-alerts', label: 'Price Alerts', icon: Bell, desc: 'WhatsApp & email triggers' },
    { id: 'local-mobility', label: 'Local Mobility', icon: Bus, desc: 'Airport cabs, metro & buses' },
    { id: 'temple-essentials', label: 'Temple Essentials', icon: ShoppingBag, desc: 'Verified pooja & prasadam shops' },
    { id: 'whatsapp-center', label: 'WhatsApp Center', icon: MessageSquare, desc: 'Business Cloud API gateway' },
    { id: 'reports', label: 'Reports & Export', icon: FileSpreadsheet, desc: 'National Index CSV & PDF' },
    { id: 'methodology', label: 'Methodology', icon: BookOpen, desc: 'Laspeyres mathematical model' },
  ];

  const handleTabClick = (tabId: string) => {
    onSelectTab(tabId);
    setToolsDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => handleTabClick('home')}
            className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#071A33] text-[#1677D2] flex items-center justify-center font-bold shadow-sm transition-transform group-hover:scale-105">
              <Plane className="w-5 h-5 text-sky-400 rotate-[-15deg]" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#071A33] leading-none whitespace-nowrap">
                AeroPulse<span className="text-[#1677D2]">India</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase mt-0.5">
                Aviation Intelligence
              </span>
            </div>
          </button>

          {/* Zone 2: Primary Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            {primaryNav.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`relative py-1 whitespace-nowrap transition-colors hover:text-[#071A33] cursor-pointer ${
                    isActive ? 'text-[#1677D2] font-semibold' : ''
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-[-18px] left-0 right-0 h-0.5 bg-[#1677D2] rounded-full" />
                  )}
                </button>
              );
            })}

            {/* Dropdown for More Tools */}
            <div className="relative">
              <button
                onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
                className={`flex items-center gap-1.5 py-1 whitespace-nowrap transition-colors hover:text-[#071A33] cursor-pointer ${
                  toolsNav.some((t) => t.id === currentTab) ? 'text-[#1677D2] font-semibold' : ''
                }`}
              >
                <span>Platform Tools</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${toolsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {toolsDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setToolsDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-20 grid grid-cols-1 divide-y divide-slate-100">
                    <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Mobility, Predictions & Governance
                    </div>
                    <div className="p-1 space-y-0.5 max-h-96 overflow-y-auto">
                      {toolsNav.map((tool) => {
                        const Icon = tool.icon;
                        const isToolActive = currentTab === tool.id;
                        return (
                          <button
                            key={tool.id}
                            onClick={() => handleTabClick(tool.id)}
                            className={`w-full flex items-start gap-3 p-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                              isToolActive ? 'bg-sky-50 text-[#1677D2]' : 'hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <div className="p-1.5 rounded-md bg-slate-100 text-slate-600 mt-0.5 shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-slate-900">{tool.label}</div>
                              <div className="text-[11px] text-slate-500 truncate">{tool.desc}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Zone 3: Actions & Account */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* AeroPulse AI Button */}
            <button
              onClick={onOpenChat}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#1677D2] bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1677D2]" />
              <span>AeroPulse AI</span>
            </button>

            {/* User Account / Profile */}
            {currentUser ? (
              <button
                onClick={() => handleTabClick('account')}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <div className="w-6 h-6 rounded-full bg-[#071A33] text-white flex items-center justify-center text-[10px] font-bold">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[100px] truncate">{currentUser.name}</span>
                {currentUser.role === 'admin' && (
                  <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                    Admin
                  </span>
                )}
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#071A33] hover:bg-[#1677D2] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Admin shortcut if logged in as admin */}
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => handleTabClick('admin')}
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                title="Admin Console"
              >
                <ShieldCheck className="w-4 h-4 text-amber-600" />
              </button>
            )}
          </div>

          {/* Mobile hamburger toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenChat}
              className="p-2 text-[#1677D2] hover:bg-sky-50 rounded-lg cursor-pointer"
              title="AeroPulse AI"
            >
              <Sparkles className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 max-h-[80vh] overflow-y-auto space-y-4">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
              Core Modules
            </div>
            {[
              { id: 'home', label: 'Home', icon: Plane },
              { id: 'flights', label: 'Flight Search & Compare', icon: Plane },
              { id: 'airfare-index', label: 'National Airfare Index', icon: TrendingUp },
              { id: 'airfare-analytics', label: 'Advanced Analytics', icon: BarChart3 },
              { id: 'predictions', label: 'AI Price Prediction', icon: Sparkles },
              { id: 'flight-status', label: 'Flight Status & Radar', icon: Radio },
              { id: 'price-alerts', label: 'Price Alerts', icon: Bell },
              { id: 'temple-explorer', label: 'Temple Explorer', icon: Landmark },
              { id: 'temple-essentials', label: 'Temple Essentials & Shops', icon: ShoppingBag },
              { id: 'explore-india', label: 'Explore India', icon: Compass },
              { id: 'local-mobility', label: 'Local Mobility & Cabs', icon: Bus },
              { id: 'whatsapp-center', label: 'WhatsApp Integration', icon: MessageSquare },
              { id: 'reports', label: 'Reports & Export', icon: FileSpreadsheet },
              { id: 'methodology', label: 'Methodology Documentation', icon: BookOpen },
            ].map((nav) => {
              const Icon = nav.icon;
              const active = currentTab === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => handleTabClick(nav.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active ? 'bg-sky-50 text-[#1677D2] font-semibold' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 text-slate-500" />
                  <span>{nav.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            {currentUser ? (
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#071A33] text-white flex items-center justify-center text-xs font-bold">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">{currentUser.name}</div>
                    <div className="text-[11px] text-slate-500">{currentUser.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => handleTabClick('account')}
                  className="text-xs font-semibold text-[#1677D2] px-2 py-1 bg-white border border-slate-200 rounded"
                >
                  Account
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 text-center text-sm font-semibold text-white bg-[#071A33] rounded-lg"
              >
                Sign In / Register
              </button>
            )}
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => handleTabClick('admin')}
                className="w-full py-2 text-center text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg"
              >
                Open Admin Dashboard
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
