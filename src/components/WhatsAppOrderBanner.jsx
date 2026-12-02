import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { MessageCircle, Phone, Clock, X, ArrowRight } from 'lucide-react';
import { buildCartOrderWhatsAppUrl } from '../utils/whatsapp';

export default function WhatsAppOrderBanner() {
  const { cart, finalTotalNGN, formatPrice, totalItemCount } = useCart();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const whatsappHref = buildCartOrderWhatsAppUrl(cart, finalTotalNGN, formatPrice);

  return (
    <section
      aria-label="WhatsApp order notice"
      className="bg-[#f4f2eb] border-b border-[#e5e1d5]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-3.5">
        <div className="relative rounded-2xl bg-white border border-[#1b4332]/25 shadow-xs p-3.5 sm:p-4 pr-10 sm:pr-12 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
          {/* Dismiss control */}
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-7 h-7 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors cursor-pointer"
            aria-label="Dismiss WhatsApp order banner"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>

          {/* Left Notice Copy */}
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#d8f3dc] text-[#1b4332] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <MessageCircle className="w-5 h-5 text-[#1b4332]" strokeWidth={1.9} />
            </div>

            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide">
                  <Clock className="w-3 h-3 shrink-0" strokeWidth={2} />
                  <span>Paystack Checkout Pending</span>
                </span>
                <h2 className="text-xs sm:text-sm font-extrabold text-[#143224]">
                  Place Your Order Directly on WhatsApp for Now
                </h2>
              </div>
              <p className="text-[11px] sm:text-xs text-stone-600 leading-relaxed font-normal">
                While our Paystack online payment gateway is being activated, please send your order directly to our sales desk on WhatsApp for quick confirmation and depot pickup details.
              </p>
            </div>
          </div>

          {/* Right CTA Buttons */}
          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2 shrink-0 lg:pl-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#25d366] hover:bg-[#20ba5a] active:scale-[0.98] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-current shrink-0" />
              <span>
                {totalItemCount > 0
                  ? `Order Cart on WhatsApp (${totalItemCount})`
                  : 'Contact on WhatsApp to Order'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
            </a>

            <a
              href="tel:+2348060551016"
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#faf9f5] hover:bg-[#f4f2eb] text-[#1b4332] border border-[#e5e1d5] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#2d6a4f] shrink-0" strokeWidth={1.85} />
              <span>0806 055 1016</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
