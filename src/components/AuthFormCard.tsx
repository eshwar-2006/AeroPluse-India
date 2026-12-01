import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Lock,
  Mail,
  User as UserIcon,
  Phone,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Info,
} from 'lucide-react';
import { api, ApiError } from '../services/api';
import { UserProfile } from '../types';

interface AuthFormCardProps {
  onAuthSuccess: (user: UserProfile, token: string) => void;
  onClose?: () => void;
  initialMode?: 'login' | 'register';
}

export const AuthFormCard: React.FC<AuthFormCardProps> = ({
  onAuthSuccess,
  onClose,
  initialMode = 'login',
}) => {
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [redirectNotice, setRedirectNotice] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const scheduleAction = (fn: () => void, delayMs: number) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(fn, delayMs);
  };

  const switchMode = (registerMode: boolean) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setIsRegister(registerMode);
    setError('');
    setRedirectNotice('');
    setSuccessMsg('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setRedirectNotice('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (isRegister) {
        const res = await api.register({
          name: name.trim(),
          email: email.trim(),
          phoneNumber: phoneNumber.trim() || undefined,
          password,
        });
        setSuccessMsg(
          res.message || 'Account ready! Redirecting to AeroPulse Portal...'
        );
        scheduleAction(() => {
          onAuthSuccess(res.user, res.token);
          onClose?.();
        }, 550);
      } else {
        const res = await api.login({
          email: email.trim(),
          password,
        });
        setSuccessMsg(
          res.message || 'Welcome back! Redirecting to AeroPulse Portal...'
        );
        scheduleAction(() => {
          onAuthSuccess(res.user, res.token);
          onClose?.();
        }, 550);
      }
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        if (err.code === 'ACCOUNT_NOT_FOUND') {
          setRedirectNotice(
            err.message ||
              'No account found for this email. Redirecting to Create Account...'
          );
          scheduleAction(() => {
            setIsRegister(true);
            setError('');
          }, 850);
          return;
        }
        if (err.code === 'ACCOUNT_EXISTS') {
          setRedirectNotice(
            err.message ||
              'Account already exists for this email. Redirecting to Sign In...'
          );
          scheduleAction(() => {
            setIsRegister(false);
            setPassword('');
            setError('');
          }, 850);
          return;
        }
        setError(err.message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Authentication failed. Please verify your details.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (role: 'user' | 'admin') => {
    switchMode(false);
    if (role === 'admin') {
      setEmail('admin@aeropulse.in');
      setPassword('adminPass2026');
      setName('AeroPulse Operations Lead');
    } else {
      setEmail('traveler@aeropulse.in');
      setPassword('travelPass2026');
      setName('Kathroth Eeshwar');
      setPhoneNumber('+91 98480 12345');
    }
  };

  return (
    <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
      {/* Header */}
      <div className="bg-[#071A33] px-6 py-5 text-white flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white">
            {isRegister
              ? 'Create AeroPulse Account'
              : 'Sign in to AeroPulse India'}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            {isRegister
              ? 'New travelers register here to enter the intelligence portal'
              : 'Existing accounts redirect directly to your portal'}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
            aria-label="Close authentication modal"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-2 bg-slate-100 p-1 mx-6 mt-5 rounded-xl border border-slate-200">
        <button
          type="button"
          onClick={() => switchMode(false)}
          className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            !isRegister
              ? 'bg-white text-[#071A33] shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => switchMode(true)}
          className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            isRegister
              ? 'bg-white text-[#071A33] shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Create Account
        </button>
      </div>

      {/* Form Body */}
      <div className="p-6 pt-4">
        {error && (
          <div className="mb-4 p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
            {error}
          </div>
        )}

        {redirectNotice && (
          <div className="mb-4 p-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{redirectNotice}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kathroth Eeshwar"
                  className="w-full pl-9 pr-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-[#1677D2] focus:bg-white"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@aeropulse.in"
                className="w-full pl-9 pr-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-[#1677D2] focus:bg-white"
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                WhatsApp Mobile (Optional, for Price Alerts)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 98480 12345"
                  className="w-full pl-9 pr-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-[#1677D2] focus:bg-white"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                minLength={isRegister ? 6 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isRegister ? 'Minimum 6 characters' : '••••••••'}
                className="w-full pl-9 pr-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-[#1677D2] focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2.5 bg-[#071A33] hover:bg-[#1677D2] text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <span>
              {loading
                ? isRegister
                  ? 'Creating Account...'
                  : 'Verifying Account...'
                : isRegister
                ? 'Create Account & Enter Portal'
                : 'Sign In to Portal'}
            </span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Quick Demo Credentials */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2 text-center">
            Quick One-Click Demo Credentials
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('user')}
              className="p-2 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-center transition-colors cursor-pointer"
            >
              Traveler Demo
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('admin')}
              className="p-2 text-xs font-medium bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-center transition-colors cursor-pointer flex items-center justify-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Lead</span>
            </button>
          </div>
        </div>

        {/* Toggle between register & login */}
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => switchMode(!isRegister)}
            className="text-xs text-[#1677D2] font-semibold hover:underline cursor-pointer"
          >
            {isRegister
              ? 'Already have an account? Sign in to Portal'
              : 'Not registered yet? Create an account'}
          </button>
        </div>
      </div>
    </div>
  );
};

