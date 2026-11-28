import React, { useState, useEffect } from 'react';
import { X, Search, Package, Clock, CheckCircle2, Truck, Home, AlertCircle, Loader2, ShieldCheck, MapPin, Copy, Check, Building2, Phone } from 'lucide-react';

const STAGES = [
  { key: 'Order Received', label: 'Order Received', icon: Package },
  { key: 'Processing', label: 'Processing at Facility', icon: Clock },
  { key: 'Ready for Dispatch', label: 'Ready for Pickup / Dispatch', icon: ShieldCheck },
  { key: 'Dispatched', label: 'Collected / In Transit', icon: Truck },
  { key: 'Delivered', label: 'Completed / Handed Over', icon: Home }
];

export default function OrderTrackingModal({ isOpen, onClose, initialTrackingId = '', initialVerify = '' }) {
  const [trackingId, setTrackingId] = useState(initialTrackingId);
  const [verificationValue, setVerificationValue] = useState(initialVerify);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTrackingId) setTrackingId(initialTrackingId);
    if (initialVerify) setVerificationValue(initialVerify);
  }, [initialTrackingId, initialVerify]);

  const handleCopyDetails = () => {
    if (!order) return;
    const text = `📦 LABUK AGRO ORDER PICK-UP DETAILS
Tracking ID: ${order.trackingId}
Customer: ${order.customerName}
Collection Facility: Labuk Agro Ltd, Unit 22, Technology Incubation Center (TIC), Ajilosun Ikere Road, Ado Ekiti, Ekiti State, Nigeria
Facility Helpline: 0806 055 1016 / 0805 713 9999
Instructions: Please present this Tracking ID to the depot dispatch desk to collect this order.`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  if (!isOpen) return null;

  const handleTrack = async (e) => {
    e?.preventDefault();
    if (!trackingId.trim() || !verificationValue.trim()) {
      setError('Please provide both your Tracking ID and the email or phone number used at checkout.');
      return;
    }

    setLoading(true);
    setError(null);
    setOrder(null);

    try {
      const res = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trackingId: trackingId.trim(),
          verificationValue: verificationValue.trim()
        })
      });

      const data = await res.json();

      if (res.ok && data.success && data.order) {
        setOrder(data.order);
      } else {
        setError(data.message || 'No matching order found. Please check your Tracking ID and verification details.');
      }
    } catch (err) {
      setError(err.message || 'Network error while looking up order. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const currentStageIndex = order 
    ? STAGES.findIndex(s => s.key.toLowerCase() === (order.deliveryStatus || '').toLowerCase())
    : -1;

  const isCancelled = order?.deliveryStatus === 'Cancelled' || order?.deliveryStatus === 'Refunded';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div 
        className="relative bg-white w-full max-w-2xl rounded-2xl sm:rounded-3xl shadow-2xl border border-[#e5e1d5] overflow-hidden my-4 sm:my-8 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e5e1d5] bg-[#faf9f5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#2d6a4f]" strokeWidth={1.75} />
            <h3 className="font-extrabold text-stone-900 text-base sm:text-lg">
              Track Your Labuk Agro Order
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center p-1.5 rounded-full hover:bg-stone-200 text-stone-500 hover:text-stone-900 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 xs:p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          {/* Tracking Form */}
          <form onSubmit={handleTrack} className="bg-[#faf9f5] p-4 sm:p-5 rounded-2xl border border-[#e5e1d5] space-y-3">
            <p className="text-xs sm:text-sm text-stone-600 font-normal">
              Enter your unique Tracking ID and verification email or phone number to view live fulfillment progress.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Order Tracking ID</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. LAG-20261111-A8F42K"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="w-full min-h-[42px] bg-white border border-[#e5e1d5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 font-mono focus:outline-hidden focus:border-[#1b4332]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Verification Email or Phone</label>
                <input
                  type="text"
                  required
                  placeholder="Email or phone used at checkout"
                  value={verificationValue}
                  onChange={(e) => setVerificationValue(e.target.value)}
                  className="w-full min-h-[42px] bg-white border border-[#e5e1d5] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 focus:outline-hidden focus:border-[#1b4332]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] active:scale-[0.98] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
                  <span>Looking up Order...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" strokeWidth={1.75} />
                  <span>Track Order</span>
                </>
              )}
            </button>
          </form>

          {/* Error Message */}
          {error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} />
              <span>{error}</span>
            </div>
          )}

          {/* Order Results */}
          {order && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* Order Status Badge & Topline */}
              <div className="p-4 rounded-2xl bg-[#faf9f5] border border-[#e5e1d5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] uppercase font-bold text-stone-500">Tracking ID</div>
                  <div className="font-mono text-base sm:text-lg font-black text-[#1b4332] tabular-nums">
                    {order.trackingId}
                  </div>
                  <div className="text-xs text-stone-600 mt-0.5">
                    Customer: <strong className="text-stone-900">{order.customerName}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    order.paymentStatus === 'PAID' ? 'bg-emerald-100 text-[#1b4332]' : 'bg-amber-100 text-amber-800'
                  }`}>
                    Payment: {order.paymentStatus}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#1b4332] text-white">
                    {order.deliveryStatus}
                  </span>
                </div>
              </div>

              {/* Visual Multi-Stage Progress Tracker */}
              {!isCancelled ? (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">
                    Fulfillment Progress
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 sm:gap-2.5">
                    {STAGES.map((stage, idx) => {
                      const Icon = stage.icon;
                      const isPastOrCurrent = currentStageIndex >= idx;
                      const isCurrent = currentStageIndex === idx;

                      return (
                        <div
                          key={stage.key}
                          className={`p-3 rounded-xl border transition-all flex sm:flex-col items-center sm:text-center gap-2.5 sm:gap-2 ${
                            isCurrent
                              ? 'border-[#1b4332] bg-[#d8f3dc]/40 text-[#1b4332] font-bold shadow-xs'
                              : isPastOrCurrent
                              ? 'border-emerald-300 bg-emerald-50/50 text-[#2d6a4f]'
                              : 'border-[#e5e1d5] bg-white text-stone-400 opacity-60'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            isPastOrCurrent ? 'bg-[#1b4332] text-white' : 'bg-stone-200 text-stone-500'
                          }`}>
                            {isPastOrCurrent ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-300" strokeWidth={2} />
                            ) : (
                              <Icon className="w-4 h-4" strokeWidth={1.75} />
                            )}
                          </div>
                          <div className="text-[11px] leading-tight font-semibold">
                            {stage.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                  This order has been marked as <strong>{order.deliveryStatus}</strong>. Please reach out to Labuk Agro customer care for assistance.
                </div>
              )}

              {/* Order Items & Destination Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Items */}
                <div className="bg-[#faf9f5] p-4 rounded-2xl border border-[#e5e1d5] space-y-2">
                  <div className="font-bold text-stone-900 uppercase text-[11px] pb-1 border-b border-[#e5e1d5]">
                    Items in Order
                  </div>
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-stone-700">
                      <div>
                        <span className="font-bold text-stone-900 tabular-nums">{item.quantity}x</span> {item.name}
                        <span className="text-[10px] text-stone-500 block">{item.size}</span>
                      </div>
                      <span className="font-bold text-stone-900 tabular-nums">
                        ₦{(item.lineTotalNGN || (item.unitPriceNGN * item.quantity)).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#e5e1d5] flex justify-between font-extrabold text-stone-900 text-sm">
                    <span>Total Amount</span>
                    <span className="tabular-nums">₦{order.grandTotalNGN.toLocaleString()}</span>
                  </div>
                </div>

                {/* Company Pickup Facility & Handover Pass */}
                <div className="bg-[#f0f7f3] p-4 rounded-2xl border border-emerald-200/80 space-y-3">
                  <div className="flex items-center justify-between pb-1.5 border-b border-emerald-200/60">
                    <div className="font-bold text-[#143224] uppercase text-[11px] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#2d6a4f]" strokeWidth={2} />
                      <span>Facility Collection Depot</span>
                    </div>
                    <span className="text-[10px] font-bold bg-[#d8f3dc] text-[#143224] px-2 py-0.5 rounded-full">
                      Self-Arranged Pickup
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-stone-700 leading-relaxed">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-stone-500 block">Depot Address</span>
                      <strong className="text-stone-900 font-semibold block">
                        Labuk Agro Ltd — Unit 22, Technology Incubation Center, Ajilosun Ikere Road, Ado Ekiti, Ekiti State, Nigeria
                      </strong>
                    </div>

                    <div className="pt-1 flex flex-wrap items-center gap-x-3 text-[11px] text-stone-600">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-[#2d6a4f]" /> 0806 055 1016
                      </span>
                      <span>•</span>
                      <span>0805 713 9999</span>
                    </div>

                    <div className="pt-2 border-t border-emerald-100 text-[11px] text-[#143224] bg-white/70 p-2.5 rounded-xl border border-emerald-100">
                      <p className="font-semibold text-stone-900 mb-0.5">Courier Collection Pass:</p>
                      <p>
                        Present Tracking ID <strong className="font-mono text-[#143224]">{order.trackingId}</strong> to depot staff or send your chosen logistics rider (GIG, Speedaf, DHL, or local dispatch) to this facility for handover.
                      </p>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-[11px] text-stone-500">
                      <span>Customer: <strong className="text-stone-800">{order.customerName}</strong></span>
                      <span>Tel: {order.maskedPhone}</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyDetails}
                      className="w-full mt-2 py-2 px-3 bg-white hover:bg-emerald-50 text-[#143224] border border-[#1b4332]/30 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Pick-Up & Depot Details</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
