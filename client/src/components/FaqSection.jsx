import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { faqs } from '../data/testimonials';

export const FaqSection = () => {
  const [openId, setOpenId] = useState(faqs[0].id);

  const toggle = (id) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-cream" aria-label="Frequently Asked Questions">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest/80 font-sans block mb-2">
            EVERYTHING YOU NEED TO KNOW
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-medium">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-muted">
            Got questions about custom fittings, bridal timelines, or shipping? We have you covered.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-card rounded-2xl sm:rounded-3xl border border-taupe/60 overflow-hidden transition-all duration-300 shadow-xs hover:shadow-soft"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full px-6 sm:px-8 py-5 sm:py-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-medium text-rose tracking-wider uppercase">
                      {faq.category}
                    </span>
                    <span className="text-taupe-dark">•</span>
                    <h3 className="font-serif text-base sm:text-lg font-medium text-charcoal">
                      {faq.question}
                    </h3>
                  </div>

                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ${
                    isOpen ? 'bg-forest text-cream' : 'bg-cream text-charcoal hover:bg-taupe'
                  }`}>
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-6 pt-1 text-xs sm:text-sm text-muted leading-relaxed border-t border-taupe/30">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Card */}
        <div className="mt-12 text-center p-6 rounded-3xl bg-cream-200/50 border border-taupe/60">
          <p className="text-xs sm:text-sm font-medium text-charcoal">
            Have a custom query not covered here?
          </p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-full bg-forest text-cream text-xs font-semibold hover:bg-forest-hover transition-colors"
            >
              Chat on WhatsApp (+91 98765 43210)
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full bg-card border border-taupe text-charcoal text-xs font-semibold hover:bg-cream transition-colors"
            >
              Send Us a Note
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
