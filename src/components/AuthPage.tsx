import React from 'react';
import { Plane, ShieldCheck, TrendingUp, Bell } from 'lucide-react';
import { UserProfile } from '../types';
import { AuthFormCard } from './AuthFormCard';

interface AuthPageProps {
  onAuthSuccess: (user: UserProfile, token: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#071A33] via-[#0B2547] to-[#113768] flex flex-col justify-between p-4 sm:p-8 font-sans antialiased">
      <div className="max-w-5xl w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-6">
        {/* Left Brand & Portal Overview */}
        <div className="text-white space-y-6">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15">
            <img
              src="/assets/aistudio/image_89e5813e.png"
              alt="AeroPulse India"
              className="h-8 w-auto object-contain bg-white rounded-lg p-1"
            />
            <div>
              <div className="text-lg font-extrabold tracking-tight leading-none">
                AeroPulse<span className="text-sky-400"> India</span>
              </div>
              <div className="text-[11px] text-sky-200 font-medium">
                National Airfare Intelligence Portal
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Your Journey. <span className="text-sky-400">Smarter.</span> Every Mile.
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Sign in with your registered account to enter the AeroPulse India portal immediately. New to the platform? Unregistered emails are automatically guided to create an account.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-sky-300 text-xs font-bold">
                <TrendingUp className="w-4 h-4" />
                <span>Live RAFI Index</span>
              </div>
              <p className="text-[11px] text-slate-300">
                Real-time Laspeyres airfare index &amp; AI fare predictions.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold">
                <Bell className="w-4 h-4" />
                <span>Price Alerts &amp; Shrines</span>
              </div>
              <p className="text-[11px] text-slate-300">
                WhatsApp fare-drop triggers, temple explorer &amp; transit.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Owned &amp; Maintained by KHATROTH ESHWAR (@eshwar-2006)</span>
          </div>
        </div>

        {/* Right Auth Card */}
        <div className="flex justify-center lg:justify-end">
          <AuthFormCard onAuthSuccess={onAuthSuccess} />
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center text-[11px] text-slate-400 pt-4 flex items-center justify-center gap-2">
        <Plane className="w-3.5 h-3.5 text-sky-400" />
        <span>© 2026 AeroPulse India · KHATROTH ESHWAR (@eshwar-2006)</span>
      </div>
    </div>
  );
};

