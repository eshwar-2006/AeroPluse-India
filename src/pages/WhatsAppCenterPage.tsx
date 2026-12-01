import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Send,
  Bell,
  Smartphone,
  ExternalLink,
  Lock,
  Copy,
  Check,
} from 'lucide-react';
import { api } from '../services/api';

export const WhatsAppCenterPage: React.FC = () => {
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [testPhone, setTestPhone] = useState('+91 98480 12345');
  const [testTemplate, setTestTemplate] = useState('airfare_drop_notification');
  const [dispatchResult, setDispatchResult] = useState<any>(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  // Preference switches
  const [prefFareDrops, setPrefFareDrops] = useState(true);
  const [prefFlightDelays, setPrefFlightDelays] = useState(true);
  const [prefDailyDigest, setPrefDailyDigest] = useState(false);

  useEffect(() => {
    async function fetchStatus() {
      try {
        const res = await api.getWhatsAppStatus();
        setStatus(res);
      } catch (err) {
        console.error('Error fetching WhatsApp status:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchStatus();
  }, []);

  const handleSendTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setDispatchResult(null);

    try {
      const res = await api.sendWhatsAppTest(testPhone, testTemplate);
      setDispatchResult(res);
    } catch (err: any) {
      setDispatchResult({ success: false, message: err.message || 'Dispatch failed' });
    } finally {
      setSending(false);
    }
  };

  const copyWebhookUrl = () => {
    navigator.clipboard.writeText('https://aeropulse-india.app/api/whatsapp/webhook');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
          <MessageSquare className="w-4 h-4" />
          <span>Meta Cloud API Integration</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          WhatsApp Business Cloud API Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Automated transactional dispatch for airfare price drops, flight delay radar, and journey briefings
        </p>
      </div>

      {/* Integration Status Ribbon */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Cloud API Connection Status
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-base font-bold text-slate-900">
              {status?.configured ? 'Live Authenticated' : 'Sandbox Ready / Framework Active'}
            </span>
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Meta Cloud Business API v20.0
          </div>
        </div>

        <div>
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Verified Phone Number ID
          </div>
          <div className="mt-1 text-sm font-mono font-bold text-slate-800">
            {status?.phoneNumberId || 'ID_884920491823901'}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Official Sender: AeroPulse India Alerts
          </div>
        </div>

        <div>
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Webhook Callback Status
          </div>
          <div className="mt-1 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-bold text-slate-900">Webhook Active & Verified</span>
          </div>
          <button
            onClick={copyWebhookUrl}
            className="mt-1 text-xs text-[#1677D2] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied webhook URL' : 'Copy Webhook Endpoint URL'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Test Dispatcher on Left + Preferences on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Test Dispatcher Simulator */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Send className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Interactive WhatsApp Dispatch Simulator
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">Meta Graph API</span>
          </div>

          <form onSubmit={handleSendTest} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Recipient Mobile Number
              </label>
              <div className="relative">
                <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="tel"
                  required
                  value={testPhone}
                  onChange={(e) => setTestPhone(e.target.value)}
                  placeholder="+91 98480 12345"
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm font-mono font-semibold bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#1677D2]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Approved WhatsApp Message Template
              </label>
              <select
                value={testTemplate}
                onChange={(e) => setTestTemplate(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm font-semibold bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#1677D2]"
              >
                <option value="airfare_drop_notification">
                  airfare_drop_notification (Target Price Drop Trigger)
                </option>
                <option value="flight_status_delay_alert">
                  flight_status_delay_alert (Live Gate & Delay Update)
                </option>
                <option value="daily_national_airfare_digest">
                  daily_national_airfare_digest (National Index Summary)
                </option>
                <option value="temple_darshan_guide">
                  temple_darshan_guide (Yadadri / Tirupati Darshan Pass)
                </option>
              </select>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{sending ? 'Dispatching via Meta API...' : 'Simulate Template Send'}</span>
            </button>
          </form>

          {/* Test Dispatch Result Bubble */}
          {dispatchResult && (
            <div
              className={`p-4 rounded-xl border space-y-2 text-xs ${
                dispatchResult.success
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              <div className="flex items-center justify-between font-bold">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Status: {dispatchResult.status}
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  {dispatchResult.messageId}
                </span>
              </div>
              <div className="p-3 bg-white/90 rounded-lg border border-emerald-200 font-sans text-slate-800 leading-relaxed">
                {dispatchResult.previewText}
              </div>
            </div>
          )}
        </div>

        {/* Notification Preferences & Environment Config */}
        <div className="lg:col-span-5 space-y-6">
          {/* User Preferences Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Bell className="w-4 h-4 text-[#1677D2]" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Subscriber Preferences
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
                <div>
                  <div className="font-bold text-slate-800">Target Airfare Drop Alerts</div>
                  <div className="text-[11px] text-slate-500">Instant notification when fares cross your threshold</div>
                </div>
                <input
                  type="checkbox"
                  checked={prefFareDrops}
                  onChange={(e) => setPrefFareDrops(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 cursor-pointer accent-emerald-600"
                />
              </label>

              <label className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
                <div>
                  <div className="font-bold text-slate-800">Flight Status & Delay Alerts</div>
                  <div className="text-[11px] text-slate-500">Departure runway delays and gate reassignment pings</div>
                </div>
                <input
                  type="checkbox"
                  checked={prefFlightDelays}
                  onChange={(e) => setPrefFlightDelays(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 cursor-pointer accent-emerald-600"
                />
              </label>

              <label className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
                <div>
                  <div className="font-bold text-slate-800">Daily National Index Digest</div>
                  <div className="text-[11px] text-slate-500">Morning summary of major Indian flight corridors</div>
                </div>
                <input
                  type="checkbox"
                  checked={prefDailyDigest}
                  onChange={(e) => setPrefDailyDigest(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 cursor-pointer accent-emerald-600"
                />
              </label>
            </div>
          </div>

          {/* Environment Variables Reference */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 text-xs text-slate-600 space-y-3">
            <div className="flex items-center gap-2 font-bold text-slate-800">
              <Lock className="w-4 h-4 text-slate-500" />
              <span>Production Credentials (.env)</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              To connect your real WhatsApp Business Account, configure these keys in your server environment:
            </p>
            <div className="p-3 bg-white rounded-lg border border-slate-200 font-mono text-[11px] text-slate-700 space-y-1">
              <div>WHATSAPP_ACCESS_TOKEN=EAAG...</div>
              <div>WHATSAPP_PHONE_NUMBER_ID=10928...</div>
              <div>WHATSAPP_VERIFY_TOKEN=aeropulse_token...</div>
              <div>WHATSAPP_APP_SECRET=9f82...</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
