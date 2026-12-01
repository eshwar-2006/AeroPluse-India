import React from 'react';
import { Plane, Shield, ExternalLink, HelpCircle, FileText } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="bg-[#071A33] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-xl p-1.5 shadow-sm inline-flex items-center justify-center">
                <img
                  src="/assets/aistudio/image_89e5813e.png"
                  alt="AeroPulse India"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white block leading-tight">
                  AeroPulse<span className="text-sky-400"> India</span>
                </span>
                <span className="text-[11px] text-slate-400 font-medium">Your Journey. Smarter. Every Mile.</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              India’s unified aviation intelligence and smart travel platform. Integrating the National Airfare Index, predictive ML pricing algorithms, live flight radar, multimodal airport transit, and heritage temple discovery.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                DGCA-Grounded Index
              </span>
              <span aria-hidden="true">·</span>
              <span>ISO 27001 Protocol</span>
            </div>
          </div>

          {/* Col 2: Aviation & Index */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Aviation Intelligence
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onSelectTab('airfare-index')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  National Airfare Index
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('airfare-analytics')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Corridor Volatility Analysis
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('predictions')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  AI Price Forecasting
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('flight-status')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Flight Status Radar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('price-alerts')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  WhatsApp Price Alerts
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Discovery & Transit */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Travel & Shrines
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onSelectTab('temple-explorer')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Temple Explorer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('temple-essentials')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Temple Essentials & Stores
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('explore-india')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Explore India Destinations
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('local-mobility')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Airport Cabs & Metro Express
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('whatsapp-center')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  WhatsApp Cloud Setup
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Governance & Transparency */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Transparency
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onSelectTab('methodology')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Laspeyres Index Formula
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('reports')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Data Reports & CSV Export
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('admin')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Data Feed Monitor
                </button>
              </li>
              <li>
                <span className="text-slate-500">DGCA Tariff Filings 2026</span>
              </li>
              <li>
                <span className="text-slate-500">Privacy & Terms of Service</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="max-w-2xl leading-relaxed">
            Data Transparency Notice: Airfare observations and price indices are compiled from public airline reservation feeds, DGCA tariff gazettes, and official corridor statistics. Forecasts represent statistical estimations and do not constitute guaranteed bookable tariffs.
          </p>
          <div className="text-slate-400 shrink-0 text-center md:text-right">
            © 2026 AeroPulse India · Owned &amp; Maintained by{' '}
            <a
              href="https://github.com/eshwar-2006"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline font-medium"
            >
              KHATROTH ESHWAR (@eshwar-2006)
            </a>
            . All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
