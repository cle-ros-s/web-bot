import React, { useState, useEffect } from 'react';
import { X, Sparkles, Copy, Check, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const PromoPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { triggerConfetti, showToast } = useShop();

  useEffect(() => {
    const dismissed = localStorage.getItem('zariya_promo_dismissed');
    if (!dismissed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    setIsOpen(false);
    localStorage.setItem('zariya_promo_dismissed', 'true');
  };

  const copyCode = () => {
    navigator.clipboard.writeText('WELCOME10');
    setCopied(true);
    triggerConfetti();
    showToast('Promo code WELCOME10 copied to clipboard! (10% OFF)', 'success');
    setTimeout(() => {
      setCopied(false);
      close();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div 
        className="fixed inset-0 bg-charcoal/50 backdrop-blur-xs transition-opacity"
        onClick={close}
      />

      <div className="relative bg-card rounded-3xl overflow-hidden shadow-2xl max-w-lg w-full border border-taupe z-10 animate-fade-in">
        <button
          onClick={close}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-cream/80 hover:bg-taupe text-charcoal flex items-center justify-center transition-colors"
          aria-label="Close promotion dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-8 sm:p-10 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose/40 text-charcoal text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-forest" />
            <span>WELCOME TO ZARIYA</span>
          </div>

          <h3 className="font-serif text-3xl font-medium text-charcoal leading-tight">
            Enjoy 10% Off Your First Order
          </h3>

          <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed max-w-sm mx-auto">
            Experience handcrafted mulberry silks and bespoke bridal ensembles with our welcome blessing.
          </p>

          {/* Coupon Display Box */}
          <div className="mt-6 p-4 rounded-2xl bg-cream border border-taupe/80 flex items-center justify-between">
            <div className="text-left">
              <span className="text-[10px] uppercase font-bold text-muted tracking-wider block">YOUR VOUCHER CODE</span>
              <span className="font-mono text-lg font-bold text-forest tracking-widest">WELCOME10</span>
            </div>

            <button
              onClick={copyCode}
              className="px-4 py-2 rounded-full bg-forest text-cream text-xs font-semibold hover:bg-forest-hover transition-colors flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-sage" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <button
            onClick={close}
            className="mt-6 text-xs text-muted hover:text-charcoal underline"
          >
            Continue browsing the catalog
          </button>

        </div>
      </div>
    </div>
  );
};
