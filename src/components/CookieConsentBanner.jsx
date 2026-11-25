import React, { useState, useEffect } from 'react';
import { Cookie, ShieldCheck, Check, X, SlidersHorizontal, Lock, Info } from 'lucide-react';

const STORAGE_KEY = 'labuk_cookie_consent_v1';

export function getStoredCookieConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function saveCookieConsent(preferences) {
  try {
    const payload = {
      essential: true, // Always active
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return payload;
  } catch (e) {
    return preferences;
  }
}

export default function CookieConsentBanner({ onOpenPolicy, isPreferencesOpen, onClosePreferences }) {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  
  // Preference States
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  // Load initial preferences
  useEffect(() => {
    const saved = getStoredCookieConsent();
    if (!saved) {
      setIsVisible(true);
    } else {
      setAnalyticsEnabled(Boolean(saved.analytics));
      setMarketingEnabled(Boolean(saved.marketing));
    }
  }, []);

  // Sync external request to open preferences panel (e.g. from footer or hash)
  useEffect(() => {
    if (isPreferencesOpen) {
      const saved = getStoredCookieConsent();
      if (saved) {
        setAnalyticsEnabled(Boolean(saved.analytics));
        setMarketingEnabled(Boolean(saved.marketing));
      }
      setShowPreferences(true);
    }
  }, [isPreferencesOpen]);

  const handleAcceptAll = () => {
    saveCookieConsent({ analytics: true, marketing: true });
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    setIsVisible(false);
    setShowPreferences(false);
    if (onClosePreferences) onClosePreferences();
  };

  const handleRejectOptional = () => {
    saveCookieConsent({ analytics: false, marketing: false });
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    setIsVisible(false);
    setShowPreferences(false);
    if (onClosePreferences) onClosePreferences();
  };

  const handleSavePreferences = () => {
    saveCookieConsent({
      analytics: analyticsEnabled,
      marketing: marketingEnabled
    });
    setIsVisible(false);
    setShowPreferences(false);
    if (onClosePreferences) onClosePreferences();
  };

  return (
    <>
      {/* 1. Floating Banner (Visible until choice is made) */}
      {isVisible && !showPreferences && (
        <aside 
          aria-label="Cookie consent banner"
          className="fixed bottom-0 sm:bottom-4 left-0 sm:left-4 right-0 sm:right-4 z-40 max-w-4xl sm:mx-auto bg-white/95 backdrop-blur-md rounded-t-2xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl border border-[#e5e1d5] border-b-0 sm:border-b animate-in slide-in-from-bottom duration-300"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1 pr-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#d8f3dc] text-[#1b4332] flex items-center justify-center shrink-0">
                  <Cookie className="w-4 h-4 text-[#1b4332]" strokeWidth={2} />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#143224] tracking-tight">
                  Your privacy matters
                </h3>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed font-normal">
                Labuk Agro Ltd uses essential cookies to ensure our website works properly, including shopping cart, checkout, and security features. With your permission, we may also use optional cookies to understand website usage and improve our services.
              </p>
              <p className="text-[11px] text-stone-500 font-normal">
                You can accept or reject optional cookies, or customise your preferences. Read our{' '}
                <button
                  type="button"
                  onClick={() => onOpenPolicy && onOpenPolicy('privacy')}
                  className="text-[#1b4332] font-semibold underline hover:text-[#2d6a4f] cursor-pointer"
                >
                  Privacy Policy
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onOpenPolicy && onOpenPolicy('cookie')}
                  className="text-[#1b4332] font-semibold underline hover:text-[#2d6a4f] cursor-pointer"
                >
                  Cookie Policy
                </button>{' '}
                for more information.
              </p>
            </div>

            {/* Banner Action Buttons */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto shrink-0 pt-1 md:pt-0">
              <button
                type="button"
                onClick={handleRejectOptional}
                className="flex-1 md:flex-none min-h-[42px] px-3.5 py-2 rounded-xl border border-[#e5e1d5] bg-stone-100 hover:bg-stone-200/80 active:scale-95 text-stone-800 text-xs font-bold transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => setShowPreferences(true)}
                className="flex-1 md:flex-none min-h-[42px] px-3.5 py-2 rounded-xl border border-[#1b4332]/20 bg-white hover:bg-stone-50 active:scale-95 text-[#1b4332] text-xs font-bold transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Manage Preferences
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="w-full md:w-auto min-h-[42px] px-4 py-2 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] active:scale-95 text-white text-xs font-bold transition-all cursor-pointer whitespace-nowrap text-center shadow-xs"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* 2. Cookie Preferences Modal Panel */}
      {showPreferences && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
        >
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-[#e5e1d5] w-full max-w-xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-[#e5e1d5] bg-[#faf9f5] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#d8f3dc] text-[#1b4332] flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-4 h-4 text-[#1b4332]" strokeWidth={2} />
                </div>
                <div>
                  <h3 id="cookie-preferences-title" className="text-base sm:text-lg font-extrabold text-[#143224]">
                    Cookie Preferences Panel
                  </h3>
                  <p className="text-[11px] text-stone-500 font-normal">
                    Customise your choices. Non-essential trackers remain inactive without your consent.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowPreferences(false);
                  if (onClosePreferences) onClosePreferences();
                }}
                className="w-8 h-8 rounded-full hover:bg-stone-200/70 flex items-center justify-center text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
                aria-label="Close preferences"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            {/* Content List */}
            <div className="p-4 sm:p-6 space-y-4 max-h-[60vh] overflow-y-auto text-xs sm:text-sm">
              {/* Essential Cookies */}
              <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e5e1d5] space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900 text-sm">Essential Cookies</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-[#d8f3dc] px-2 py-0.5 rounded-full uppercase">
                      <Lock className="w-2.5 h-2.5" />
                      Always Active
                    </span>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 select-none">Required</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-normal">
                  Necessary for shopping cart, checkout, security, and core website functions. Cannot be switched off in our systems.
                </p>
              </div>

              {/* Analytics Cookies */}
              <div className="p-4 rounded-2xl bg-white border border-[#e5e1d5] space-y-2 hover:border-stone-300 transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="font-bold text-stone-900 text-sm">Analytics Cookies</span>
                    <span className="ml-2 text-[10px] font-semibold text-stone-500 uppercase bg-stone-100 px-1.5 py-0.5 rounded">
                      Optional
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={analyticsEnabled}
                      onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1b4332]"></div>
                  </label>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-normal">
                  Help us understand website usage and improve our services by collecting anonymous visitor analytics.
                </p>
              </div>

              {/* Marketing Cookies */}
              <div className="p-4 rounded-2xl bg-white border border-[#e5e1d5] space-y-2 hover:border-stone-300 transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="font-bold text-stone-900 text-sm">Marketing Cookies</span>
                    <span className="ml-2 text-[10px] font-semibold text-stone-500 uppercase bg-stone-100 px-1.5 py-0.5 rounded">
                      Optional
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={marketingEnabled}
                      onChange={(e) => setMarketingEnabled(e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1b4332]"></div>
                  </label>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-normal">
                  Used for marketing measurement or relevant promotional activities where implemented.
                </p>
              </div>
            </div>

            {/* Preference Controls Buttons */}
            <div className="p-4 sm:p-5 border-t border-[#e5e1d5] bg-[#faf9f5] flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={handleRejectOptional}
                className="w-full sm:w-auto min-h-[42px] px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-xs font-bold transition-all cursor-pointer text-center"
              >
                Reject Optional
              </button>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="flex-1 sm:flex-none min-h-[42px] px-4 py-2.5 rounded-xl border border-[#1b4332] text-[#1b4332] hover:bg-emerald-50 text-xs font-bold transition-all cursor-pointer text-center"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="flex-1 sm:flex-none min-h-[42px] px-5 py-2.5 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] text-white text-xs font-bold transition-all cursor-pointer text-center shadow-xs"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
