import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  FileText, 
  RotateCcw, 
  Cookie, 
  Printer, 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  ExternalLink,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { POLICIES, POLICY_METADATA } from '../data/policies';

export default function PolicyModal({ isOpen, onClose, initialPolicy = 'privacy', onOpenCookieSettings }) {
  const [activeTab, setActiveTab] = useState(initialPolicy);

  useEffect(() => {
    if (initialPolicy && POLICIES[initialPolicy]) {
      setActiveTab(initialPolicy);
    }
  }, [initialPolicy, isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentPolicy = POLICIES[activeTab] || POLICIES.privacy;

  const tabs = [
    { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
    { id: 'terms', label: 'Terms of Service', icon: FileText },
    { id: 'refund', label: 'Refund & Returns', icon: RotateCcw },
    { id: 'cookie', label: 'Cookie Policy', icon: Cookie }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 xs:p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-[#e5e1d5] w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-modal-title"
      >
        {/* Top Header Bar */}
        <div className="p-4 sm:p-6 border-b border-[#e5e1d5] bg-[#faf9f5] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <img 
              src="/images/labuk-main-logo.jpg" 
              alt="Labuk Agro Ltd" 
              className="h-10 sm:h-12 w-auto object-contain rounded-lg border border-[#e5e1d5] shadow-xs"
              onError={(e) => {
                e.currentTarget.src = "/images/IMG-20261106-WA0029.jpg";
              }}
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#1b4332] bg-[#d8f3dc] px-2 py-0.5 rounded-md">
                  {currentPolicy.badge}
                </span>
              </div>
              <h2 id="policy-modal-title" className="text-lg sm:text-2xl font-extrabold text-[#143224] tracking-tight mt-0.5">
                {currentPolicy.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              title="Print Policy"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e5e1d5] bg-white text-stone-700 hover:text-stone-900 hover:bg-stone-50 text-xs font-medium cursor-pointer transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-stone-500" strokeWidth={1.75} />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full hover:bg-stone-200/70 flex items-center justify-center text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
              aria-label="Close policy documentation"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Tab Navigation Navigation Bar */}
        <div className="flex items-center gap-1.5 px-3 sm:px-6 py-2.5 bg-[#f4f1ea] border-b border-[#e5e1d5] overflow-x-auto no-scrollbar shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-[#1b4332] text-white shadow-xs'
                    : 'text-stone-700 hover:bg-white/80 hover:text-stone-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-300' : 'text-stone-500'}`} strokeWidth={1.75} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dates Meta Banner */}
        <div className="bg-emerald-50/60 border-b border-emerald-100/60 px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between text-[11px] sm:text-xs text-[#1b4332] gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Effective Date:</span>
            <span className="tabular-nums">{currentPolicy.effectiveDate}</span>
            <span className="text-emerald-400">•</span>
            <span className="font-semibold">Last Updated:</span>
            <span className="tabular-nums">{currentPolicy.lastUpdated}</span>
          </div>
          {activeTab === 'cookie' && onOpenCookieSettings && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCookieSettings();
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1b4332] hover:text-[#2d6a4f] underline cursor-pointer"
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>Customise Cookie Preferences</span>
            </button>
          )}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-6 sm:space-y-8 text-stone-800 text-xs sm:text-sm leading-relaxed">
          {currentPolicy.sections.map((section) => (
            <div key={section.id} className="space-y-3 pb-4 border-b border-stone-100 last:border-b-0 last:pb-0">
              <h3 className="text-sm sm:text-base font-bold text-[#143224] flex items-center gap-2">
                <span>{section.title}</span>
              </h3>

              {section.content && (
                <div className="space-y-2 text-stone-700 whitespace-pre-line font-normal">
                  {section.content}
                </div>
              )}

              {/* Bullets List */}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-1.5 pl-2 sm:pl-4">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-stone-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2d6a4f] shrink-0 mt-2" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Subsections if present */}
              {section.subsections && section.subsections.length > 0 && (
                <div className="space-y-4 pt-1 pl-1 sm:pl-3">
                  {section.subsections.map((sub, sIdx) => (
                    <div key={sIdx} className="bg-[#faf9f5] border border-[#e5e1d5] rounded-xl p-3 sm:p-4 space-y-2">
                      <h4 className="text-xs sm:text-sm font-bold text-[#1b4332]">
                        {sub.subtitle}
                      </h4>
                      {sub.content && (
                        <p className="text-stone-700 whitespace-pre-line text-xs">
                          {sub.content}
                        </p>
                      )}
                      {sub.bullets && (
                        <ul className="space-y-1 pl-2">
                          {sub.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2 text-xs text-stone-700">
                              <span className="w-1 h-1 rounded-full bg-[#1b4332] shrink-0 mt-1.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {section.extra && (
                <p className="text-stone-700 whitespace-pre-line text-xs sm:text-sm italic pt-1">
                  {section.extra}
                </p>
              )}

              {/* Contact Details Card */}
              {section.contactDetails && (
                <div className="bg-[#faf9f5] border border-[#e5e1d5] rounded-2xl p-4 sm:p-5 mt-3 space-y-3">
                  <div className="flex items-center gap-2 text-[#1b4332] font-bold text-sm">
                    <Building2 className="w-4 h-4 shrink-0 text-[#2d6a4f]" strokeWidth={1.75} />
                    <span>{POLICY_METADATA.businessName}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-700 pt-1">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>{POLICY_METADATA.address}</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-stone-500 shrink-0" strokeWidth={1.75} />
                        <span className="tabular-nums">
                          {POLICY_METADATA.phones.map((phone, pIdx) => (
                            <React.Fragment key={phone}>
                              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-[#1b4332] underline">
                                {phone}
                              </a>
                              {pIdx < POLICY_METADATA.phones.length - 1 ? ' / ' : ''}
                            </React.Fragment>
                          ))}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-stone-500 shrink-0" strokeWidth={1.75} />
                        <a href={`mailto:${POLICY_METADATA.email}`} className="hover:text-[#1b4332] underline">
                          {POLICY_METADATA.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Modal Footer Controls */}
        <div className="p-3.5 sm:p-5 border-t border-[#e5e1d5] bg-[#faf9f5] flex items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-stone-500 hidden sm:block">
            Labuk Agro Ltd • Nigeria Data Protection Act 2023 Compliant
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] text-white text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ml-auto"
          >
            I Understand & Close
          </button>
        </div>
      </div>
    </div>
  );
}
