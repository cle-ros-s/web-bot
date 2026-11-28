import React from 'react';
import { Award, Headphones, Heart, Globe, Sparkles } from 'lucide-react';

export const TrustStrip = () => {
  const trustItems = [
    {
      icon: Award,
      title: 'Quality You Can Trust',
      subtitle: 'Premium products handpicked for you.'
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      subtitle: "We're here to help, 24/7."
    },
    {
      icon: Heart,
      title: 'Loved by Thousands',
      subtitle: 'Join our happy customer community.'
    },
    {
      icon: Globe,
      title: 'Sustainable Choice',
      subtitle: 'Thoughtful shopping for a better tomorrow.'
    }
  ];

  return (
    <section className="py-8 bg-cream border-y border-taupe/60" aria-label="Our Commitments">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4 items separated by thin vertical dividers matching reference */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`flex items-start gap-4 px-3 sm:px-6 py-2 ${
                  index !== 0 ? 'lg:border-l lg:border-taupe/80' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-forest shadow-xs flex-shrink-0 border border-taupe/50">
                  <Icon className="w-5 h-5 stroke-[1.75]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-charcoal">
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
