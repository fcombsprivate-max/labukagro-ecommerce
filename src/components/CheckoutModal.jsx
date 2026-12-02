import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, CheckCircle2, ShieldCheck, CreditCard, Building2, Download, Loader2, MapPin, Copy, Check, Phone, Clock } from 'lucide-react';
import { buildCartOrderWhatsAppUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function CheckoutModal({ onOpenPolicy }) {
  const {
    cart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    clearCart,
    finalTotalNGN,
    formatPrice
  } = useCart();

  const [step, setStep] = useState('form'); // 'form' or 'success'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: 'Labuk Agro Facility Collection (Unit 22, TIC, Ado-Ekiti)',
    city: '',
    state: 'Ekiti',
    shippingMethod: 'pickup',
    paymentMethod: 'paystack',
    notes: ''
  });

  const [orderSummary, setOrderSummary] = useState(null);

  if (!isCheckoutOpen) return null;

  const shippingCostNGN = 0;
  const grandTotalNGN = finalTotalNGN;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const payload = {
        customer: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: 'Labuk Agro Facility Collection (Unit 22, TIC, Ado-Ekiti)',
          city: formData.city || 'Ado-Ekiti',
          state: formData.state || 'Ekiti',
          shippingMethod: 'pickup',
          notes: formData.notes || '',
          marketingConsent: Boolean(marketingConsent)
        },
        items: cart.map(item => ({
          productId: item.product.id,
          size: item.variant.size,
          quantity: item.quantity
        })),
        shippingMethod: 'pickup',
        paymentMethod: formData.paymentMethod
      };

      const res = await fetch('/api/payment/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to initialize payment.');
      }

      if (formData.paymentMethod === 'paystack' && data.authorizationUrl) {
        // Clear cart and redirect to Paystack hosted checkout
        clearCart();
        window.location.href = data.authorizationUrl;
        return;
      }

      // If bank transfer or fallback
      if (formData.paymentMethod === 'bank') {
        const generatedOrder = {
          orderId: data.orderReference,
          date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
          items: [...cart],
          customer: { ...formData },
          totalNGN: data.grandTotalNGN,
          bankDetails: data.bankDetails
        };
        setOrderSummary(generatedOrder);
        setIsSubmitting(false);
        setStep('success');
        clearCart();
      }
    } catch (err) {
      console.error('Checkout error:', err);
      setErrorMessage(err.message || 'Unable to process checkout. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div 
        className="relative bg-white w-full max-w-2xl rounded-2xl sm:rounded-3xl shadow-2xl border border-[#e5e1d5] overflow-hidden my-4 sm:my-8 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e5e1d5] flex items-center justify-between bg-[#faf9f5]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#2d6a4f]" strokeWidth={1.75} />
            <h3 className="font-extrabold text-stone-900 text-base sm:text-lg">
              {step === 'form' ? 'Checkout & Farm Dispatch' : 'Order Confirmed'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsCheckoutOpen(false)}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center p-1.5 rounded-full hover:bg-stone-200 text-stone-500 hover:text-stone-900 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 xs:p-6 sm:p-8 overflow-y-auto flex-1">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              
              {/* Temporary WhatsApp Direct Order Banner (Displayed Only at Checkout Pending Paystack) */}
              <div className="rounded-2xl bg-[#f0f7f3] border-2 border-[#2d6a4f]/40 p-4 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold uppercase tracking-wide">
                    <Clock className="w-3 h-3 shrink-0" strokeWidth={2} />
                    <span>Paystack Checkout Pending</span>
                  </span>
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#143224]">
                    Place Your Order Directly on WhatsApp for Now
                  </h4>
                </div>
                <p className="text-[11px] sm:text-xs text-stone-600 leading-relaxed">
                  While our Paystack online payment gateway is being activated, please send your order directly to our sales desk on WhatsApp for quick confirmation and depot pickup details.
                </p>
                <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2">
                  <a
                    href={buildCartOrderWhatsAppUrl(cart, grandTotalNGN, formatPrice, formData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] active:scale-[0.98] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Contact on WhatsApp to Order</span>
                  </a>
                  <a
                    href="tel:+2348060551016"
                    className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#faf9f5] text-[#1b4332] border border-[#e5e1d5] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors tabular-nums whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#2d6a4f] shrink-0" strokeWidth={1.85} />
                    <span>0806 055 1016</span>
                  </a>
                </div>
              </div>

              {/* Customer Contact */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1b4332] text-white flex items-center justify-center text-[10px]">1</span>
                  <span>Contact Information</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Omolara Adeleke"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full min-h-[42px] bg-[#faf9f5] border border-[#e5e1d5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 focus:outline-hidden focus:border-[#1b4332]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Phone Number (WhatsApp)</label>
                    <input
                      type="tel"
                      required
                      placeholder="0806 055 1016"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full min-h-[42px] bg-[#faf9f5] border border-[#e5e1d5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 tabular-nums focus:outline-hidden focus:border-[#1b4332]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="client@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[42px] bg-[#faf9f5] border border-[#e5e1d5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 focus:outline-hidden focus:border-[#1b4332]"
                    />
                  </div>
                </div>
              </div>

              {/* Logistics & Pick-Up Notice (Delivery is not handled by company) */}
              <div className="space-y-3 pt-2 border-t border-[#f1efe7]">
                <div className="bg-[#faf9f5] border-2 border-[#1b4332] rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#d8f3dc] text-[#1b4332] flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4 text-[#1b4332]" strokeWidth={2} />
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#143224] uppercase tracking-wide">
                        Self-Arranged Logistics / Facility Pick-Up
                      </h4>
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#d8f3dc] text-[#1b4332] px-2.5 py-1 rounded-full">
                      ₦0 Delivery Charge
                    </span>
                  </div>

                  <p className="text-xs text-stone-700 leading-relaxed font-normal">
                    <strong className="text-stone-900 font-semibold">Important Notice:</strong> Labuk Agro Ltd does not provide direct shipping or delivery services. Once your payment is verified, your official <strong className="text-stone-900 font-semibold">Order Number</strong> and company <strong className="text-stone-900 font-semibold">pick-up depot address</strong> will be displayed immediately so you can dispatch a logistics courier of your choice (e.g. GIG Logistics, Speedaf, DHL, or your preferred driver/rider) to collect your order from our facility.
                  </p>

                  {/* Company Collection Address Preview */}
                  <div className="bg-white rounded-xl p-3 border border-[#e5e1d5] flex items-start gap-2.5 text-xs text-stone-800">
                    <MapPin className="w-4 h-4 text-[#2d6a4f] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <div className="font-bold text-[#143224]">Official Collection Facility Address:</div>
                      <div>Labuk Agro Ltd, Unit 22, Technology Incubation Center (TIC), Ajilosun Ikere Road, Ado Ekiti, Ekiti State, Nigeria</div>
                      <div className="text-[11px] text-stone-500 mt-0.5">Pick-Up Desk Helpline: 0806 055 1016 / 0805 713 9999</div>
                    </div>
                  </div>
                </div>

                {/* Customer Contact & Courier Notes */}
                <div className="space-y-3 pt-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1b4332] text-white flex items-center justify-center text-[10px]">2</span>
                    <span>Customer & Collection Representative Details</span>
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Customer / Business City & State</label>
                      <input
                        type="text"
                        placeholder="e.g. Lagos, Abuja, Ado-Ekiti"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full min-h-[42px] bg-[#faf9f5] border border-[#e5e1d5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 focus:outline-hidden focus:border-[#1b4332]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">State / Region</label>
                      <select
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full min-h-[42px] bg-[#faf9f5] border border-[#e5e1d5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 focus:outline-hidden focus:border-[#1b4332]"
                      >
                        <option value="Ekiti">Ekiti State (Facility Location)</option>
                        <option value="Lagos">Lagos State</option>
                        <option value="Abuja">Abuja (FCT)</option>
                        <option value="Oyo">Oyo State (Ibadan)</option>
                        <option value="Ondo">Ondo State</option>
                        <option value="Rivers">Rivers (Port Harcourt)</option>
                        <option value="Kano">Kano State</option>
                        <option value="Ogun">Ogun State</option>
                        <option value="Other">Other Nigerian State / Region</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Logistics / Courier Notes (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 'I will send GIG Logistics' or 'Driver picking up on Friday'"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full min-h-[42px] bg-[#faf9f5] border border-[#e5e1d5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 focus:outline-hidden focus:border-[#1b4332]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method Simulation */}
              <div className="space-y-3 pt-2 border-t border-[#f1efe7]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1b4332] text-white flex items-center justify-center text-[10px]">3</span>
                  <span>Payment Method</span>
                </h4>
                
                <div className="space-y-2">
                  <label 
                    className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all min-h-[52px] ${
                      formData.paymentMethod === 'paystack' 
                        ? 'border-[#1b4332] bg-[#d8f3dc]/30' 
                        : 'border-[#e5e1d5] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="paystack"
                        checked={formData.paymentMethod === 'paystack'}
                        onChange={() => setFormData({ ...formData, paymentMethod: 'paystack' })}
                      />
                      <div>
                        <div className="text-xs font-bold text-stone-900">Card / Paystack / USSD</div>
                        <div className="text-[11px] text-stone-600">Automated payment receipt verification</div>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-[#1b4332] shrink-0" strokeWidth={1.75} />
                  </label>

                  <label 
                    className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all min-h-[52px] ${
                      formData.paymentMethod === 'bank' 
                        ? 'border-[#1b4332] bg-[#d8f3dc]/30' 
                        : 'border-[#e5e1d5] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="bank"
                        checked={formData.paymentMethod === 'bank'}
                        onChange={() => setFormData({ ...formData, paymentMethod: 'bank' })}
                      />
                      <div>
                        <div className="text-xs font-bold text-stone-900">Corporate Bank Transfer</div>
                        <div className="text-[11px] text-stone-600">Labuk Agro Ltd corporate account</div>
                      </div>
                    </div>
                    <Building2 className="w-5 h-5 text-[#1b4332] shrink-0" strokeWidth={1.75} />
                  </label>
                </div>
              </div>

              {/* Order Final Summary Box */}
              <div className="bg-[#faf9f5] p-3.5 sm:p-4 rounded-2xl border border-[#e5e1d5] space-y-2 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-stone-900 tabular-nums">{formatPrice(finalTotalNGN)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Logistics / Delivery</span>
                  <span className="font-semibold text-[#2d6a4f]">₦0 (Customer Pick-Up)</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base font-extrabold text-[#143224] pt-2 border-t border-[#e5e1d5]">
                  <span>Total Payable</span>
                  <span className="tabular-nums">{formatPrice(grandTotalNGN)}</span>
                </div>
              </div>

              {/* Marketing Consent & Privacy Disclosure */}
              <div className="space-y-2 pt-1 border-t border-[#e5e1d5]/70">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-stone-700 select-none py-1">
                  <input
                    type="checkbox"
                    checked={marketingConsent}
                    onChange={(e) => setMarketingConsent(e.target.checked)}
                    className="mt-0.5 rounded text-[#1b4332] focus:ring-[#1b4332]"
                  />
                  <span>Keep me updated with seasonal harvest offers and farm updates from Labuk Agro (optional)</span>
                </label>

                <p className="text-[11px] text-stone-500 leading-relaxed font-normal">
                  By placing an order, you agree to our{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPolicy && onOpenPolicy('terms')}
                    className="text-[#1b4332] font-semibold underline hover:text-[#2d6a4f] cursor-pointer"
                  >
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPolicy && onOpenPolicy('refund')}
                    className="text-[#1b4332] font-semibold underline hover:text-[#2d6a4f] cursor-pointer"
                  >
                    Refund Policy
                  </button>
                  , and acknowledge our{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPolicy && onOpenPolicy('privacy')}
                    className="text-[#1b4332] font-semibold underline hover:text-[#2d6a4f] cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  . Card credentials are encrypted and processed by Paystack — we never store full card details or PINs on our servers.
                </p>
              </div>

              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                  {errorMessage}
                </div>
              )}

              {/* Submit Button with Loading State */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] py-3.5 sm:py-4 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] active:scale-[0.98] text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
                    <span>{formData.paymentMethod === 'paystack' ? 'Connecting to Paystack Secure Checkout...' : 'Processing Order...'}</span>
                  </>
                ) : (
                  <span>
                    {formData.paymentMethod === 'paystack' ? 'Pay via Paystack' : 'Place Order'} • <span className="tabular-nums">{formatPrice(grandTotalNGN)}</span>
                  </span>
                )}
              </button>

            </form>
          ) : (
            /* Order Success Receipt Screen */
            <div className="space-y-5 sm:space-y-6 text-center py-2 sm:py-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#d8f3dc] text-[#1b4332] flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-[#2d6a4f]" strokeWidth={1.75} />
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 mt-1">
                  Thank You, {orderSummary.customer.fullName}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto mt-1 font-normal">
                  Your order has been recorded at Labuk Agro Ltd. Your official Order Number and company pick-up facility address are displayed below so you can arrange courier collection.
                </p>
              </div>

              {/* Official Pick-Up Address & Order Number Callout Box */}
              <div className="bg-[#faf9f5] border-2 border-[#1b4332] rounded-2xl p-4 sm:p-5 text-left space-y-3.5 max-w-lg mx-auto shadow-sm">
                <div className="flex justify-between items-center border-b border-[#e5e1d5] pb-3 flex-wrap gap-2">
                  <div>
                    <div className="text-[10px] text-stone-500 uppercase font-bold tracking-wider">Official Order Number</div>
                    <div className="font-mono font-black text-base sm:text-lg text-[#1b4332] tabular-nums tracking-wider">{orderSummary.orderId}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(`Labuk Agro Order Pick-Up Pass:\nOrder Number: ${orderSummary.orderId}\nCompany Collection Address: Unit 22, Technology Incubation Center (TIC), Ajilosun Ikere Road, Ado Ekiti, Ekiti State, Nigeria\nContact Desk: 0806 055 1016 / 0805 713 9999\nCustomer: ${orderSummary.customer.fullName}`);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2500);
                    }}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95 transition-all"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied Details' : 'Copy Pick-Up Details'}</span>
                  </button>
                </div>

                {/* Company Depot Address Card */}
                <div className="bg-white rounded-xl p-3.5 border border-[#e5e1d5] space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#143224]">
                    <MapPin className="w-4 h-4 text-[#2d6a4f] shrink-0" strokeWidth={1.75} />
                    <span>Company Collection Facility Address:</span>
                  </div>
                  <div className="text-xs text-stone-800 font-semibold pl-5 leading-relaxed">
                    Labuk Agro Ltd<br />
                    Unit 22, Technology Incubation Center (TIC),<br />
                    Ajilosun Ikere Road, Ado Ekiti, Ekiti State, Nigeria
                  </div>
                  <div className="text-[11px] text-stone-600 pl-5 pt-1">
                    Pick-Up Coordination Desk: 0806 055 1016 / 0805 713 9999
                  </div>
                </div>

                {/* Logistics Instructions */}
                <div className="bg-emerald-50/70 rounded-xl p-3 border border-emerald-100 text-xs text-[#1b4332] leading-relaxed">
                  <strong>Courier Dispatch Instructions:</strong> Labuk Agro Ltd does not handle shipping. Please send a logistics company or courier of your choice (e.g. GIG Logistics, Speedaf, DHL, or local dispatch rider) to our facility address above. Provide your courier with Order Number: <span className="font-mono font-bold">{orderSummary.orderId}</span>.
                </div>

                {/* Items */}
                <div className="space-y-2 pt-2 border-t border-[#e5e1d5]">
                  <div className="text-[11px] font-bold text-stone-900 uppercase">Items Ordered</div>
                  {orderSummary.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-stone-700 text-xs">
                      <span>
                        <span className="tabular-nums">{item.quantity}</span>x {item.product.name} ({item.variant.size})
                      </span>
                      <span className="font-bold text-stone-900 tabular-nums">
                        {formatPrice(item.variant.priceNGN * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#e5e1d5] pt-3 flex justify-between font-extrabold text-sm text-[#143224]">
                  <span>Total Amount</span>
                  <span className="tabular-nums">{formatPrice(orderSummary.totalNGN)}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center justify-center gap-2.5 sm:gap-3 pt-2">
                <a
                  href={`https://wa.me/2348060551016?text=${encodeURIComponent(`Hello Labuk Agro, I just placed order ${orderSummary.orderId} for ${orderSummary.customer.fullName}. I will arrange a courier to collect from Unit 22, TIC, Ado-Ekiti.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full xs:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#25d366] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm hover:bg-[#20ba5a]"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Send Pick-Up Pass via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full xs:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-[#e5e1d5] text-stone-900 font-bold text-xs flex items-center justify-center gap-2 hover:bg-stone-50 cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Print Receipt</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(false)}
                  className="w-full xs:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1b4332] text-white font-bold text-xs hover:bg-[#2d6a4f] cursor-pointer flex items-center justify-center"
                >
                  Return to Store
                </button>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
