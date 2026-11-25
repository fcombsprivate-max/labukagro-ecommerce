import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Footer({ 
  onCategorySelect, 
  onWholesaleClick, 
  onOpenTracking, 
  onOpenAdmin,
  onOpenPolicy,
  onOpenCookieSettings
}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#122e23] text-emerald-100 pt-12 sm:pt-16 pb-8 sm:pb-12 border-t border-[#1b4332]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter Strip */}
        <div className="bg-[#1b4332] rounded-3xl p-5 xs:p-6 sm:p-8 lg:p-10 mb-12 sm:mb-16 border border-[#2d6a4f]/50 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="text-center lg:text-left space-y-2 max-w-xl">
            <h3 className="text-xl xs:text-2xl sm:text-3xl font-extrabold text-white">
              Subscribe to Harvest Updates
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200 font-normal">
              Direct notifications on seasonal crop harvesting, wholesale commodity pricing, and verified agro extraction updates.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#d8f3dc] text-[#1b4332] px-4 sm:px-5 py-3 rounded-xl font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#2d6a4f] shrink-0" strokeWidth={1.75} />
                <span>Thank you for subscribing to Labuk Agro updates!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full max-w-md">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 text-white placeholder-emerald-300/60 border border-white/20 rounded-xl px-4 py-2.5 sm:py-3 text-xs sm:text-sm focus:outline-hidden focus:border-emerald-300 flex-1 min-h-[44px]"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 sm:py-3 bg-white text-[#1b4332] font-bold text-xs sm:text-sm rounded-xl hover:bg-emerald-100 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Send className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Subscribe</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 sm:pb-12 border-b border-[#1b4332]">
          
          {/* Brand Info */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-3.5 sm:space-y-4">
            <div className="flex items-center gap-2.5 xs:gap-3">
              <img 
                src="/images/labuk-main-logo.jpg" 
                alt="Labuk Agro Ltd" 
                className="h-10 xs:h-11 w-auto object-contain rounded-lg border border-white/20 bg-black/40 shadow-xs"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/images/IMG-20261106-WA0029.jpg";
                }}
              />
              <span className="text-xl xs:text-2xl font-extrabold text-white tracking-tight">
                LABUK AGRO
              </span>
            </div>

            <p className="text-xs text-emerald-200 leading-relaxed font-normal">
              Operating since 2016 (inc. 2022). Advancing Nigerian agriculture through quality agro-processing (edible & external castor oils, neem oil), dedicated apiary original honey, and reliable bulk farm produce supply. Nature • Nurture • Sustain.
            </p>

            <div className="pt-2 text-xs space-y-2 text-emerald-200 font-normal">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={1.75} />
                <span>Unit 22, Technology Incubation Center, Ajilosun Ikere Road, Ado Ekiti, Ekiti State, Nigeria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" strokeWidth={1.75} />
                <a href="tel:+2348060551016" className="hover:text-white tabular-nums min-h-[24px] flex items-center">
                  0806 055 1016 / 0805 713 9999
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" strokeWidth={1.75} />
                <a href="mailto:info@labukagro.com" className="hover:text-white min-h-[24px] flex items-center">
                  info@labukagro.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-2.5 sm:space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Agro Store
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200">
              <li>
                <button 
                  type="button"
                  onClick={() => {
                    onCategorySelect('Cold-Pressed Oils');
                    scrollToSection('shop');
                  }} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Castor Oil (Edible Grade)
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => {
                    onCategorySelect('Cold-Pressed Oils');
                    scrollToSection('shop');
                  }} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Castor Oil (Topical Grade)
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => {
                    onCategorySelect('Cold-Pressed Oils');
                    scrollToSection('shop');
                  }} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Virgin Neem Essential Oil
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => {
                    onCategorySelect('Honey & Extracts');
                    scrollToSection('shop');
                  }} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Pure Raw Forest Honey
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => {
                    onCategorySelect('All Products');
                    scrollToSection('shop');
                  }} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  All Products
                </button>
              </li>
            </ul>
          </div>

          {/* Wholesale & Advisory */}
          <div className="lg:col-span-3 space-y-2.5 sm:space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Wholesale & Advisory
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200">
              <li>
                <button 
                  type="button"
                  onClick={onWholesaleClick} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Wholesale Yellow Maize Sacks
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={onWholesaleClick} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  High-Yield Castor Seeds
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={onWholesaleClick} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  200L Castor Oil Drums
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => scrollToSection('about')} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Agricultural Consultation
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => scrollToSection('about')} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Outgrower Scheme & Training
                </button>
              </li>
            </ul>
          </div>

          {/* Policies & Compliance */}
          <div className="lg:col-span-3 space-y-2.5 sm:space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Policies & Legal
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200">
              <li>
                <button 
                  type="button"
                  onClick={() => onOpenPolicy && onOpenPolicy('privacy')} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left flex items-center gap-1.5"
                >
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => onOpenPolicy && onOpenPolicy('terms')} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left flex items-center gap-1.5"
                >
                  <span>Terms of Service</span>
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => onOpenPolicy && onOpenPolicy('refund')} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left flex items-center gap-1.5"
                >
                  <span>Refund & Return Policy</span>
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => onOpenPolicy && onOpenPolicy('cookie')} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left flex items-center gap-1.5"
                >
                  <span>Cookie Policy</span>
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => onOpenCookieSettings && onOpenCookieSettings()} 
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left text-emerald-300 font-semibold flex items-center gap-1.5"
                >
                  <span>Cookie Settings</span>
                </button>
              </li>
              <li>
                <a 
                  href="mailto:info@labukagro.com" 
                  className="hover:text-white transition-colors py-0.5 text-left block"
                >
                  Contact Us
                </a>
              </li>
            </ul>

            <div className="pt-2 flex flex-col gap-1.5 text-[11px] text-emerald-300/90">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-400" strokeWidth={1.75} />
                <span>NAFDAC Certified Agro-Processing</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-400" strokeWidth={1.75} />
                <span>NDPA 2023 Data Privacy Compliant</span>
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col lg:flex-row items-center justify-between text-xs text-emerald-300/80 gap-3 text-center lg:text-left">
          <div className="space-y-1">
            <div className="tabular-nums font-medium text-emerald-200">
              © 2026 Labuk Agro Ltd. All Rights Reserved.
            </div>
            <div className="text-[11px] text-emerald-400/70">
              Unit 22, Technology Incubation Center, Ajilosun Ikere Road, Ado Ekiti, Ekiti State, Nigeria
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-emerald-200">
            <button 
              type="button" 
              onClick={() => onOpenPolicy && onOpenPolicy('privacy')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => onOpenPolicy && onOpenPolicy('terms')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => onOpenPolicy && onOpenPolicy('refund')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Refund Policy
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => onOpenPolicy && onOpenPolicy('cookie')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cookie Policy
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={() => onOpenCookieSettings && onOpenCookieSettings()} 
              className="hover:text-white transition-colors cursor-pointer underline text-emerald-300"
            >
              Cookie Settings
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={onOpenTracking} 
              className="hover:text-white transition-colors cursor-pointer font-semibold text-white"
            >
              Track Order
            </button>
            <span>•</span>
            <button 
              type="button" 
              onClick={onOpenAdmin} 
              className="hover:text-white transition-colors cursor-pointer opacity-80 hover:opacity-100"
            >
              Staff Portal
            </button>
          </div>
        </div>

        {/* Extreme End Notice */}
        <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#1b4332] text-center">
          <div className="inline-block bg-[#0b1c15] text-[#a7f3d0] border border-[#2d6a4f] py-2.5 px-3.5 sm:px-5 rounded-xl text-xs sm:text-sm font-semibold tracking-wide break-words max-w-full">
            An LTC technologies demo website this isn't live and shouldn't be treated as such
          </div>
        </div>

      </div>
    </footer>
  );
}
