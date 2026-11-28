import React, { useState, useEffect } from 'react';
import { ArrowRight, Copy, Check, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const OfferBanner = () => {
  const { showToast, triggerConfetti } = useShop();
  const [copied, setCopied] = useState(false);

  // Countdown timer for Spring Sale
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 48,
    seconds: 52
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('ZARIYA40');
    setCopied(true);
    showToast('Promo code ZARIYA40 copied! 40% OFF applied at checkout.', 'success');
    triggerConfetti();
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="deals" className="py-12 bg-cream overflow-hidden" aria-label="Special Limited-Time Offer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Banner Card */}
        <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden shadow-soft-lg bg-card border border-taupe/40">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] sm:min-h-[420px]">
            
            {/* Left side: Deep Forest Green rounded banner with text & buttons */}
            <div className="lg:col-span-6 bg-forest p-8 sm:p-12 md:p-16 flex flex-col justify-between text-cream relative z-10">
              
              <div>
                {/* Small uppercase label */}
                <div className="inline-flex items-center gap-2 text-rose text-xs font-semibold uppercase tracking-[0.25em] mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>LIMITED TIME OFFER</span>
                </div>

                {/* Heading */}
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-tight text-cream">
                  Spring Sale is Live!
                </h2>

                {/* Subtitle */}
                <p className="mt-4 text-sm sm:text-base text-cream-200/90 max-w-md font-light leading-relaxed">
                  Enjoy up to 40% off on selected handcrafted silk sarees, bridal ensembles, and contemporary fusion silhouettes.
                </p>

                {/* Countdown Timer Strip */}
                <div className="mt-6 flex items-center gap-2 sm:gap-3">
                  <div className="bg-forest-dark/60 rounded-xl px-3 py-2 text-center min-w-[54px] border border-cream/10">
                    <span className="block font-mono text-lg sm:text-xl font-bold text-cream">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] text-cream-300 uppercase tracking-widest">Hours</span>
                  </div>
                  <span className="text-rose font-bold">:</span>
                  <div className="bg-forest-dark/60 rounded-xl px-3 py-2 text-center min-w-[54px] border border-cream/10">
                    <span className="block font-mono text-lg sm:text-xl font-bold text-cream">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] text-cream-300 uppercase tracking-widest">Mins</span>
                  </div>
                  <span className="text-rose font-bold">:</span>
                  <div className="bg-forest-dark/60 rounded-xl px-3 py-2 text-center min-w-[54px] border border-cream/10">
                    <span className="block font-mono text-lg sm:text-xl font-bold text-cream">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] text-cream-300 uppercase tracking-widest">Secs</span>
                  </div>
                </div>
              </div>

              {/* Actions: Rose "Explore Deals →" button & Coupon Copy */}
              <div className="mt-8 pt-6 border-t border-cream/15 flex flex-wrap items-center gap-4">
                <a
                  href="#shop"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-semibold text-charcoal bg-rose hover:bg-rose-300 rounded-full transition-all duration-200 group shadow-sm hover:scale-[1.02]"
                >
                  <span>Explore Deals</span>
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>

                {/* Copy Coupon code button */}
                <button
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-forest-dark/70 hover:bg-forest-dark text-xs font-mono font-medium text-cream border border-cream/20 transition-colors"
                  title="Click to copy promo code"
                >
                  <span>CODE: <strong className="text-gold tracking-wider">ZARIYA40</strong></span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-sage" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-cream/70" />
                  )}
                </button>
              </div>

            </div>

            {/* Right side: Editorial women's dress photo */}
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-full">
              <img
                src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=80"
                alt="Spring luxury collection women's dresses and couture festive gowns"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-forest/40 via-transparent to-transparent lg:hidden" />
            </div>

          </div>

          {/* Large Dusty Rose Circular Badge "UP TO 40% OFF" Overlapping the Middle */}
          <div className="absolute top-1/2 left-1/2 lg:left-[50%] -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-rose shadow-xl flex flex-col items-center justify-center text-center p-2 border-4 border-card transform hover:rotate-6 transition-transform">
              <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-forest uppercase">
                UP TO
              </span>
              <span className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-forest leading-none my-0.5">
                40%
              </span>
              <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-forest uppercase">
                OFF
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
