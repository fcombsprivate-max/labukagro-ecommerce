import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, ShoppingBag, ArrowRight, Tag, Truck, ShieldCheck, Building2, MapPin, MessageCircle } from 'lucide-react';
import { buildCartOrderWhatsAppUrl } from '../utils/whatsapp';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotalNGN,
    finalTotalNGN,
    discountPercent,
    discountCode,
    discountAmountNGN,
    applyPromoCode,
    removePromoCode,
    formatPrice,
    setIsCheckoutOpen
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isCartOpen) return null;

  // Free delivery threshold: ₦50,000
  const threshold = 50000;
  const currentTotal = subtotalNGN;
  const progressPercent = Math.min(100, Math.round((currentTotal / threshold) * 100));
  const amountRemaining = Math.max(0, threshold - currentTotal);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    const res = applyPromoCode(promoInput);
    if (!res.success) {
      setPromoError(res.message);
    } else {
      setPromoInput('');
    }
  };

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 flex justify-end animate-in fade-in duration-200">
      <div 
        className="relative w-full sm:max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#e5e1d5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e5e1d5] flex items-center justify-between bg-[#faf9f5]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1b4332]" strokeWidth={1.75} />
            <h3 className="font-extrabold text-stone-900 text-base sm:text-lg">Your Cart</h3>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#d8f3dc] text-[#1b4332] tabular-nums">
              {cart.length} {cart.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center p-1.5 rounded-full hover:bg-stone-200 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Facility Pick-Up & Logistics Notice */}
        <div className="bg-[#f4f2eb] px-4 sm:px-5 py-2.5 sm:py-3 border-b border-[#e5e1d5] text-xs">
          <div className="flex items-center gap-1.5 text-[#1b4332] font-bold">
            <Building2 className="w-4 h-4 text-[#2d6a4f] shrink-0" strokeWidth={1.75} />
            <span>Facility Pick-Up & Third-Party Logistics Collection</span>
          </div>
          <p className="text-[11px] text-stone-600 mt-1 leading-relaxed font-normal">
            Labuk Agro does not handle delivery. Once payment is made, send a logistics courier of your choice with your Order Number to collect your items from our Ado-Ekiti depot.
          </p>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#faf9f5] flex items-center justify-center mx-auto text-stone-400">
                <ShoppingBag className="w-8 h-8" strokeWidth={1.75} />
              </div>
              <h4 className="font-bold text-stone-900 text-base">Your cart is empty</h4>
              <p className="text-xs text-stone-600 max-w-xs mx-auto font-normal">
                Select your pure cold-pressed oils, wild raw honey, or certified seeds.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="mt-2 min-h-[40px] px-5 py-2.5 rounded-xl bg-[#1b4332] text-white text-xs font-bold hover:bg-[#2d6a4f] cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                /* Inner radius rule: outer rounded-2xl (16px), padding p-3 (12px) -> inner img rounded (4px) */
                className="flex gap-2.5 sm:gap-3 p-3 rounded-2xl bg-[#faf9f5] border border-[#e5e1d5] items-center"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded object-cover bg-white shrink-0 border border-[#e5e1d5]"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs sm:text-sm text-stone-900 truncate">
                    {item.product.name}
                  </h4>
                  <div className="text-[11px] text-stone-600 font-medium">
                    {item.variant.size}
                  </div>
                  <div className="text-xs font-extrabold text-[#1b4332] mt-0.5 tabular-nums">
                    {formatPrice(item.variant.priceNGN * item.quantity)}
                  </div>
                </div>

                {/* Quantity Controls: 32px touch target */}
                <div className="flex items-center gap-1 bg-white border border-[#e5e1d5] rounded-lg p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, -1)}
                    className="w-8 h-8 min-w-[32px] min-h-[32px] rounded flex items-center justify-center text-xs font-bold text-stone-900 hover:bg-stone-100 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="w-6 text-center text-xs font-bold text-stone-900 tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, 1)}
                    className="w-8 h-8 min-w-[32px] min-h-[32px] rounded flex items-center justify-center text-xs font-bold text-stone-900 hover:bg-stone-100 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Remove button: 36px touch target */}
                <button
                  type="button"
                  onClick={() => removeFromCart(item.key)}
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center p-1.5 text-stone-400 hover:text-red-600 transition-colors cursor-pointer shrink-0"
                  title="Remove item"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#e5e1d5] bg-[#faf9f5] space-y-3.5 sm:space-y-4 pb-6 sm:pb-5">
            
            {/* Promo Code: Mono font specifically for promo code */}
            <form onSubmit={handleApplyPromo} className="space-y-1.5">
              {discountPercent > 0 ? (
                <div className="flex items-center justify-between bg-[#d8f3dc] px-3 py-1.5 rounded-xl border border-[#b7e4c7] text-xs">
                  <span className="flex items-center gap-1.5 text-[#1b4332] font-semibold">
                    <Tag className="w-3.5 h-3.5 text-[#2d6a4f]" strokeWidth={1.75} />
                    <span>Coupon: <span className="font-mono font-bold tracking-wider">{discountCode}</span> ({discountPercent}% OFF)</span>
                  </span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="text-red-600 font-bold hover:underline cursor-pointer p-1"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Coupon code (e.g. LABUK10)"
                    className="flex-1 bg-white border border-[#e5e1d5] rounded-xl px-3 py-1.5 text-xs text-stone-900 font-mono uppercase focus:outline-hidden focus:border-[#1b4332] min-h-[36px]"
                  />
                  <button
                    type="submit"
                    className="min-h-[36px] px-4 py-1.5 bg-[#1b4332] text-white text-xs font-bold rounded-xl hover:bg-[#2d6a4f] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              )}
              {promoError && <p className="text-[11px] text-red-600 font-medium">{promoError}</p>}
            </form>

            {/* Calculations: Tabular numbers */}
            <div className="space-y-1.5 text-xs text-stone-600 border-t border-[#e5e1d5] pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900 tabular-nums">
                  {formatPrice(subtotalNGN)}
                </span>
              </div>

              {discountPercent > 0 && (
                <div className="flex justify-between text-[#2d6a4f] font-semibold">
                  <span>Discount ({discountPercent}%)</span>
                  <span className="tabular-nums">-{formatPrice(discountAmountNGN)}</span>
                </div>
              )}

              <div className="flex justify-between text-xs text-stone-600">
                <span>Delivery / Logistics</span>
                <span className="font-semibold text-[#2d6a4f]">Customer Pick-Up (₦0)</span>
              </div>

              <div className="flex justify-between text-base font-extrabold text-[#143224] pt-2 border-t border-[#e5e1d5]">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(finalTotalNGN)}</span>
              </div>
            </div>

            {/* WhatsApp Quick Order Banner while Paystack is pending */}
            <div className="rounded-xl bg-[#f0f7f3] border border-[#2d6a4f]/25 p-3 space-y-2 text-xs">
              <div className="font-bold text-[#143224] flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-[#25d366] shrink-0" strokeWidth={2} />
                <span>Order Directly on WhatsApp (Paystack Pending)</span>
              </div>
              <p className="text-[11px] text-stone-600 leading-relaxed">
                Online Paystack checkout is currently pending activation. Tap below to send your cart items directly to our WhatsApp sales desk.
              </p>
              <a
                href={buildCartOrderWhatsAppUrl(cart, finalTotalNGN, formatPrice)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#25d366] hover:bg-[#20ba5a] active:scale-[0.98] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                <span>Place Order on WhatsApp</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              </a>
            </div>

            {/* Checkout Action: Emphasized CTA */}
            <button
              type="button"
              onClick={handleCheckoutClick}
              className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] active:scale-[0.98] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2d6a4f]" strokeWidth={1.75} />
              <span>NAFDAC Certified Agro Extracts • Direct Depot Collection</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
