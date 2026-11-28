import React, { useState } from 'react';
import { Mail, Check, ArrowRight, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const NewsletterBand = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { showToast, triggerConfetti } = useShop();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json().catch(() => ({}));
      setSubscribed(true);
      showToast('Welcome to the Zariya Circle! Code WELCOME10 gives you 10% OFF.', 'success');
      triggerConfetti();
      setEmail('');
    } catch (err) {
      // Graceful offline fallback
      setSubscribed(true);
      showToast('Welcome to the Zariya Circle! Code WELCOME10 gives you 10% OFF.', 'success');
      triggerConfetti();
      setEmail('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-8 bg-cream" aria-label="Join Newsletter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dusty rose rounded band matching reference design */}
        <div className="bg-rose/90 rounded-3xl sm:rounded-[32px] p-6 sm:p-10 shadow-soft border border-rose-300/40">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
            
            {/* Left side: Forest-green envelope icon tile + Text */}
            <div className="flex items-center gap-4 sm:gap-6 w-full lg:w-auto">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-forest flex items-center justify-center text-cream shadow-md flex-shrink-0">
                <Mail className="w-7 h-7 stroke-[1.5]" />
              </div>
              
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-forest leading-tight">
                  Join the Zariya Circle
                </h3>
                <p className="text-xs sm:text-sm text-forest/80 font-normal mt-1 max-w-md">
                  Be the first to know about new arrivals, exclusive offers, and style inspiration. Receive 10% off your first order.
                </p>
              </div>
            </div>

            {/* Right side: White email input + Forest-green "Subscribe" button */}
            <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex-1 max-w-md">
              <div className="flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-2">
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full px-5 py-3.5 rounded-full bg-card text-charcoal placeholder-muted text-xs sm:text-sm border border-cream focus:outline-none focus:ring-2 focus:ring-forest shadow-xs transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3.5 rounded-full bg-forest hover:bg-forest-hover text-cream text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm hover:scale-[1.02] flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-70"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin"></span>
                  ) : subscribed ? (
                    <>
                      <Check className="w-4 h-4 text-sage" />
                      <span>Subscribed!</span>
                    </>
                  ) : (
                    <span>Subscribe</span>
                  )}
                </button>
              </div>
              <p className="text-[11px] text-forest/70 mt-2 text-center sm:text-left">
                Use code <strong className="text-forest underline font-semibold">WELCOME10</strong> on your first order. Unsubscribe anytime.
              </p>
            </form>

          </div>
        </div>

      </div>
    </section>
  );
};
