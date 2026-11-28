import React, { useState } from 'react';
import { Sparkles, Palette, Scissors, PackageCheck, ArrowRight, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const TailoringProcess = () => {
  const { setIsAppointmentOpen, setAppointmentService } = useShop();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: '01',
      icon: Sparkles,
      title: 'Consultation',
      subtitle: 'In-studio or Virtual Video Call',
      description: 'Discuss your dream silhouette, event timing, venue lighting, and personal styling nuances with designer Meera Raghavan.',
      highlights: ['Style moodboards', 'Color psychology guidance', 'Fabric hand-feel swatches']
    },
    {
      step: '02',
      icon: Palette,
      title: 'Design & Swatches',
      subtitle: 'Original Concept Sketches',
      description: 'Review custom hand-drawn fashion illustrations, select your pure silk bases, and inspect hand-embroidered zari swatches.',
      highlights: ['Custom neckline & drape patterns', 'Pure zari embroidery motifs', 'Precision 28-point measurement guide']
    },
    {
      step: '03',
      icon: Scissors,
      title: 'Master Karigar Stitching',
      subtitle: '30+ Hours of Hand Needlework',
      description: 'Our generational artisans cut, line, and hand-embroider your piece with zardozi, French knots, gota patti, and micro-sequins.',
      highlights: ['Muslin canvas toile fitting', 'In-built 2-inch expansion margins', 'Reinforced hand-finished hemlines']
    },
    {
      step: '04',
      icon: PackageCheck,
      title: 'Trial & Delivery',
      subtitle: 'Heirloom Keepsake Packaging',
      description: 'Final fitting trial with complimentary tailoring adjustments. Delivered in our signature breathable cotton keepsake box.',
      highlights: ['Complimentary alterations included', 'Doorstep trial in metro cities', 'Insured worldwide courier']
    }
  ];

  return (
    <section id="tailoring" className="py-20 bg-cream relative" aria-label="Bespoke Custom Tailoring Process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest/80 font-sans block mb-2">
            BESPOKE ATELIER SERVICE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-medium">
            Custom Tailoring Process
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
            Every woman is unique. We shape each garment around your personality and measurements through a 4-step bespoke journey.
          </p>
        </div>

        {/* 4-Step Interactive Timeline */}
        <div className="relative">
          
          {/* Animated Connecting Line in Sage Green */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-sage/30 -translate-y-8 z-0">
            <div 
              className="h-full bg-forest transition-all duration-500 ease-out"
              style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
            {steps.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeStep === index;
              const isPast = activeStep > index;

              return (
                <div
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`cursor-pointer rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between border ${
                    isActive
                      ? 'bg-card shadow-soft-lg border-forest/30 scale-[1.02]'
                      : 'bg-card/70 hover:bg-card hover:shadow-soft border-taupe/60'
                  }`}
                >
                  <div>
                    {/* Top Step Number and Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full ${
                        isActive ? 'bg-forest text-cream' : 'bg-taupe/40 text-charcoal'
                      }`}>
                        STEP {item.step}
                      </span>

                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-forest text-cream shadow-sm'
                          : isPast
                          ? 'bg-sage/30 text-forest'
                          : 'bg-cream text-muted'
                      }`}>
                        <Icon className="w-5 h-5 stroke-[1.75]" />
                      </div>
                    </div>

                    {/* Step Title & Subtitle */}
                    <h3 className="font-serif text-xl font-medium text-charcoal">
                      {item.title}
                    </h3>
                    <p className="text-xs text-forest font-medium mt-0.5">
                      {item.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-muted mt-3 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Bullet Highlights */}
                    <div className="mt-4 pt-4 border-t border-taupe/40 space-y-1.5">
                      {item.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2 text-xs text-charcoal/85">
                          <Check className="w-3.5 h-3.5 text-sage flex-shrink-0" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setAppointmentService('Custom Stitching');
                        setIsAppointmentOpen(true);
                      }}
                      className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-forest text-cream hover:bg-forest-hover'
                          : 'bg-cream text-forest hover:bg-forest hover:text-cream'
                      }`}
                    >
                      Book for this step →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Tailoring Guarantee Banner */}
        <div className="mt-12 bg-rose/40 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-rose-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-card flex items-center justify-center text-forest shadow-xs flex-shrink-0">
              <Scissors className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg sm:text-xl font-medium text-charcoal">
                Need a blouse alteration or custom wedding ensemble?
              </h4>
              <p className="text-xs sm:text-sm text-muted mt-0.5">
                Our Indiranagar master tailors can fit within 48 hours for urgent celebrations.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setAppointmentService('Bridal Consultation');
              setIsAppointmentOpen(true);
            }}
            className="px-6 py-3 bg-forest hover:bg-forest-hover text-cream text-xs sm:text-sm font-semibold rounded-full shadow-xs whitespace-nowrap transition-transform hover:scale-[1.02]"
          >
            Schedule Consultation Now
          </button>
        </div>

      </div>
    </section>
  );
};
