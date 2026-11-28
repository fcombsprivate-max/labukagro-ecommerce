import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

export default function FloatingCart() {
  const { totalItemCount, setIsCartOpen, isCartOpen, isCheckoutOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const prevCount = useRef(totalItemCount);

  useEffect(() => {
    const handleScroll = () => {
      // Pin to top right corner as soon as user scrolls past the top navbar (~80px)
      setIsScrolled(window.scrollY > 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Micro-interaction bounce animation when an item is added to cart
  useEffect(() => {
    if (totalItemCount > prevCount.current) {
      setBump(true);
      const timer = setTimeout(() => setBump(false), 500);
      return () => clearTimeout(timer);
    }
    prevCount.current = totalItemCount;
  }, [totalItemCount]);

  // Don't render floating duplicate when at the top of the page, or when cart drawer/checkout modal is open
  if (!isScrolled || isCartOpen || isCheckoutOpen) {
    return null;
  }

  return (
    <aside 
      aria-label="Floating cart shortcut" 
      className="fixed top-3 right-3 sm:top-4 sm:right-6 z-40 animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <button 
        type="button"
        onClick={() => setIsCartOpen(true)} 
        className={`relative min-h-[38px] xs:min-h-[42px] px-3 xs:px-4 py-1.5 xs:py-2 rounded-xl bg-[#1b4332] text-white hover:bg-[#2d6a4f] active:scale-[0.96] transition-all shadow-xl border border-white/20 ring-2 ring-[#1b4332]/20 backdrop-blur-md cursor-pointer flex items-center gap-2 group ${bump ? 'scale-105 ring-4 ring-emerald-400/50' : ''}`}
        aria-label={`View Shopping Cart (${totalItemCount} items)`}
      >
        <div className="relative">
          <ShoppingBag 
            className={`w-4 h-4 xs:w-4.5 xs:h-4.5 transition-transform group-hover:scale-110 ${bump ? 'animate-cart-bump' : ''}`} 
            strokeWidth={1.85} 
          />
          {totalItemCount > 0 && (
            <span className="absolute -top-2 -right-2.5 bg-amber-500 text-stone-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center tabular-nums shadow-xs">
              {totalItemCount}
            </span>
          )}
        </div>
        <span className="text-xs xs:text-sm font-bold">Cart</span>
        {totalItemCount > 0 && (
          <span className="bg-[#143224] text-emerald-200 text-[10px] xs:text-[11px] font-bold px-1.5 py-0.5 rounded-md tabular-nums border border-emerald-500/20">
            {totalItemCount}
          </span>
        )}
      </button>
    </aside>
  );
}
