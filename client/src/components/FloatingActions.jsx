import React, { useState, useEffect } from 'react';
import { MessageCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const FloatingActions = () => {
  const { toast } = useShop();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar in Dusty Rose (#E3AEAE) fixed at top */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 z-50 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-rose transition-all duration-150 ease-out shadow-xs"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating WhatsApp Concierge Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/919876543210?text=Hello%20Zariya%20Couture%2C%20I%20would%20like%20to%20inquire%20about%20your%20sarees%20and%20custom%20tailoring."
          target="_blank"
          rel="noreferrer"
          className="group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Chat with Zariya Concierge on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white text-white" />

          {/* Floating Tooltip Pill */}
          <span className="absolute right-16 px-3.5 py-1.5 rounded-full bg-card text-charcoal text-xs font-medium shadow-glass whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-taupe">
            💬 WhatsApp Stylist Concierge
          </span>
        </a>
      </div>

      {/* Elegant Toast Notifications */}
      {toast && (
        <div className="fixed bottom-6 left-6 z-50 max-w-sm animate-fade-in pointer-events-none">
          <div className="glass-dropdown rounded-2xl p-4 shadow-2xl border border-taupe flex items-center gap-3">
            {toast.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-forest flex-shrink-0" />
            ) : toast.type === 'error' ? (
              <AlertTriangle className="w-5 h-5 text-rose flex-shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-charcoal flex-shrink-0" />
            )}
            <p className="text-xs sm:text-sm font-medium text-charcoal">
              {toast.message}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
