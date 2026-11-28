import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-cream relative overflow-hidden" aria-label="Customer Testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest/80 font-sans block mb-2">
            VOICES OF OUR MUSES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-medium">
            Loved by Thousands
          </h2>
          <p className="mt-3 text-sm text-muted">
            Read stories from brides, connoisseurs, and festive shoppers across India.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl sm:rounded-[36px] p-8 sm:p-14 shadow-soft-lg border border-taupe/40 relative">
            
            {/* Soft decorative background quote icon */}
            <div className="absolute top-8 right-8 text-rose/30 pointer-events-none">
              <Quote className="w-16 h-16 sm:w-24 sm:h-24 stroke-[1]" />
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 relative z-10">
              
              {/* Reviewer Avatar with Rose Ring */}
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full p-1.5 ring-2 ring-rose bg-cream-200 overflow-hidden shadow-md">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-full h-full object-cover rounded-full"
                    loading="lazy"
                  />
                </div>
                {/* Verified Buyer Badge */}
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-forest text-cream text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-xs">
                  Verified
                </span>
              </div>

              {/* Review Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Gold Star Ratings */}
                <div className="flex items-center justify-center md:justify-start gap-1 text-gold mb-4">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Quote Text */}
                <blockquote className="font-serif text-lg sm:text-2xl text-charcoal leading-relaxed font-normal italic">
                  "{current.quote}"
                </blockquote>

                {/* Author Details */}
                <div className="mt-6 pt-6 border-t border-taupe/40">
                  <h3 className="font-sans font-bold text-base text-charcoal">
                    {current.name}
                  </h3>
                  <p className="text-xs text-forest font-medium mt-0.5">
                    {current.role} • {current.location}
                  </p>
                  <p className="text-[11px] text-muted mt-1">
                    Purchased: <strong className="text-charcoal/80 font-normal">{current.productPurchased}</strong>
                  </p>
                </div>
              </div>

            </div>

            {/* Navigation Arrows */}
            <div className="mt-8 pt-6 border-t border-taupe/40 flex items-center justify-between">
              {/* Pagination Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === i ? 'w-6 bg-forest' : 'w-2 bg-taupe hover:bg-muted'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-taupe bg-card hover:bg-cream text-charcoal flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-forest"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full border border-taupe bg-card hover:bg-cream text-charcoal flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-forest"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
