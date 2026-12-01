import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, Bot, User, CornerDownLeft, ExternalLink, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';
import { ChatMessage } from '../types';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab?: (tab: string) => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  onNavigateToTab,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      content: `Namaste! I am **AeroPulse AI**, your intelligent aviation and travel assistant.\n\nI can assist you with:\n- **National Airfare Index**: Laspeyres index methodology and inflation rates\n- **Flight Forecasting**: When to buy vs wait for lowest tariffs\n- **Temple Pilgrimages**: Verified darshan timings for Yadadri, Tirupati, Srisailam, & Chilkur Balaji\n- **Airport Mobility**: RGIA Pushpak electric bus routes, Delhi Metro Express, and prepaid taxi counters\n\nWhat would you like to explore today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations: ['AeroPulse Grounded Knowledge Base', 'DGCA Aviation Gazette 2026'],
      suggestedActions: [
        'Explain Laspeyres Index',
        'HYD to DEL best booking window',
        'Yadadri Temple darshan timings',
        'Airport Pushpak bus routes',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (userText?: string) => {
    const textToSend = userText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.sendChatMessage(textToSend, messages);
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        content: res.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: res.citations,
        suggestedActions: res.suggestedActions,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'assistant',
        content: 'I experienced a brief disruption connecting to the aviation intelligence service. Please try again or explore our analytical dashboards.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleActionClick = (action: string) => {
    if (action.includes('Index') && onNavigateToTab) {
      onNavigateToTab('airfare-index');
      onClose();
    } else if (action.includes('Temple') && onNavigateToTab) {
      onNavigateToTab('temple-explorer');
      onClose();
    } else if (action.includes('Flight') && onNavigateToTab) {
      onNavigateToTab('flights');
      onClose();
    } else {
      handleSend(action);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl h-[85vh] max-h-[700px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#071A33] text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">AeroPulse AI</h3>
                <span className="text-[10px] font-semibold text-sky-300 bg-sky-900/60 px-2 py-0.5 rounded-full border border-sky-500/30">
                  Grounded Intelligence
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Aviation tariffs, predictive price advice, temple darshans & mobility
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/60">
          {messages.map((m) => {
            const isAssistant = m.sender === 'assistant';
            return (
              <div
                key={m.id}
                className={`flex gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}
              >
                {isAssistant && (
                  <div className="w-7 h-7 rounded-md bg-[#071A33] text-sky-400 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                    isAssistant
                      ? 'bg-white text-slate-800 border border-slate-200 shadow-xs'
                      : 'bg-[#1677D2] text-white shadow-xs'
                  }`}
                >
                  <div className="whitespace-pre-line">{m.content}</div>

                  {/* Citations */}
                  {m.citations && m.citations.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      <span className="font-medium text-slate-500">Sources:</span>
                      {m.citations.map((c, i) => (
                        <span key={i} className="text-slate-500">
                          {c}
                          {i < m.citations!.length - 1 ? ' ·' : ''}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Suggested action chips */}
                  {m.suggestedActions && m.suggestedActions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {m.suggestedActions.map((action, i) => (
                        <button
                          key={i}
                          onClick={() => handleActionClick(action)}
                          className="px-2.5 py-1 text-[11px] font-medium bg-sky-50 text-[#1677D2] hover:bg-sky-100 border border-sky-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}

                  <div
                    className={`text-[10px] mt-1.5 ${
                      isAssistant ? 'text-slate-400' : 'text-blue-100'
                    } text-right`}
                  >
                    {m.timestamp}
                  </div>
                </div>
                {!isAssistant && (
                  <div className="w-7 h-7 rounded-md bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-3 items-center text-xs text-slate-500">
              <div className="w-7 h-7 rounded-md bg-[#071A33] text-sky-400 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 shadow-xs flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-sky-500 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-sky-500 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-sky-500 animate-bounce [animation-delay:0.4s]" />
                <span className="text-[11px] text-slate-500 ml-1">Analyzing aviation database...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about airfare indices, cheapest flight dates, temple timings, or transit..."
              className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#1677D2] focus:bg-white transition-all text-slate-800 placeholder-slate-400"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="px-4 py-2.5 bg-[#071A33] hover:bg-[#1677D2] text-white text-xs sm:text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <span>Send</span>
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
          <div className="mt-1.5 text-[10px] text-slate-400 text-center flex items-center justify-center gap-1.5">
            <ShieldAlert className="w-3 h-3 text-slate-400" />
            <span>Airfare observations reflect historical & authorized tariffs; fares change dynamically.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
