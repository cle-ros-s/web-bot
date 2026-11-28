import React from 'react';
import { Sparkles, Award, Heart, Scissors, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AboutSection = () => {
  const { setIsAppointmentOpen } = useShop();

  const stats = [
    { number: '12+', label: 'Years of Heritage' },
    { number: '15,000+', label: 'Happy Customers' },
    { number: '2,500+', label: 'Handcrafted Designs' },
    { number: '18', label: 'Couture Awards' },
  ];

  return (
    <section id="about" className="py-20 bg-cream relative overflow-hidden" aria-label="About Zariya Couture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Arched Model / Founder Portrait Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Background taupe decorative circle */}
            <div className="absolute -top-4 -left-4 w-72 h-72 rounded-full bg-taupe/50 filter blur-xs -z-10" />

            {/* Arched image frame */}
            <div className="relative w-[280px] sm:w-[340px] md:w-[380px] h-[400px] sm:h-[480px]">
              <div className="w-full h-full arch-mask overflow-hidden shadow-soft-lg border-4 border-card bg-rose/40">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                  alt="Meera Raghavan, Founder & Creative Director of Zariya Couture"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>

              {/* Founder quote pill floating overlay */}
              <div className="absolute -bottom-6 -right-2 sm:-right-6 glass-panel rounded-2xl p-4 shadow-glass max-w-[240px] border border-taupe">
                <p className="font-serif italic text-xs text-charcoal leading-relaxed">
                  "Every weave carries the breath of an artisan and the grace of the woman who wears it."
                </p>
                <p className="text-[10px] font-semibold text-forest uppercase tracking-wider mt-2">
                  — Meera Raghavan, Founder
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Brand Story & Animated Counters */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[1px] bg-forest"></span>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest font-sans">
                THE ZARIYA STORY
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-medium leading-tight">
              Rooted in Tradition.
              <br />
              <span className="italic font-normal text-forest">Designed for Modern Grace.</span>
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-muted leading-relaxed">
              <p>
                Founded in 2012 by designer <strong className="text-charcoal font-medium">Meera Raghavan</strong>, Zariya Couture was born from a singular passion: honoring the ancient handloom clusters of Varanasi, Kanchipuram, and Chanderi while crafting fluid, contemporary silhouettes for the modern woman.
              </p>
              <p>
                From our flagship atelier on <strong className="text-charcoal font-medium">Rosewood Avenue in Indiranagar, Bengaluru</strong>, every single creation is hand-finished by master karigars. Whether you select an heirloom bridal lehenga or a breezy linen kurti, each piece can be custom-tailored to your exact measurements.
              </p>
            </div>

            {/* Core Values checklist */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-charcoal">
                <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                <span>100% Certified Mulberry & Handloom Silk</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-charcoal">
                <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                <span>Bespoke 1-on-1 Studio Fittings</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-charcoal">
                <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                <span>Ethical Fair Wages for 120+ Karigars</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-charcoal">
                <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                <span>Lifetime Fitting Alteration Support</span>
              </div>
            </div>

            {/* Key Stats Counter Grid */}
            <div className="mt-10 pt-8 border-t border-taupe grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-none">
                    {stat.number}
                  </span>
                  <span className="text-xs text-muted font-medium mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={() => setIsAppointmentOpen(true)}
                className="px-6 py-3.5 bg-forest hover:bg-forest-hover text-cream text-xs sm:text-sm font-semibold rounded-full shadow-sm transition-all duration-200 hover:scale-[1.02]"
              >
                Meet With Designer Meera →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
