import React from 'react';
import { ArrowUp, Mail, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { BrandEmblem, InstagramIcon, FacebookIcon, YoutubeIcon } from './BotanicalSVGs';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest text-cream relative overflow-hidden" aria-label="Footer">
      
      {/* Decorative top wave/arch accent */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-cream/15">
          
          {/* Brand & Story Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <BrandEmblem className="w-6 h-6 text-rose" />
              <span className="font-serif tracking-[0.22em] text-2xl font-bold uppercase text-cream">
                ZARIYA
              </span>
            </div>
            
            <p className="font-serif italic text-rose text-base">
              "Live Beautifully. Dress Effortlessly."
            </p>

            <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed max-w-sm">
              Founded in 2012 by designer Meera Raghavan, Zariya Couture blends traditional Indian craftsmanship with contemporary silhouettes. Every piece is hand-finished and can be custom-tailored to your exact measurements.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-forest-dark flex items-center justify-center text-cream/90 hover:text-rose hover:bg-forest-dark/80 transition-colors border border-cream/10"
                aria-label="Instagram @zariyacouture"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-forest-dark flex items-center justify-center text-cream/90 hover:text-rose hover:bg-forest-dark/80 transition-colors border border-cream/10"
                aria-label="Facebook @zariyacouture"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-forest-dark flex items-center justify-center text-cream/90 hover:text-rose hover:bg-forest-dark/80 transition-colors border border-cream/10"
                aria-label="YouTube @zariyacouture"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@zariyacouture.com"
                className="w-9 h-9 rounded-full bg-forest-dark flex items-center justify-center text-cream/90 hover:text-rose hover:bg-forest-dark/80 transition-colors border border-cream/10"
                aria-label="Email Concierge"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-base font-semibold text-rose uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-cream-200/80">
              <li><a href="#shop" className="hover:text-cream transition-colors">Catalog & Sarees</a></li>
              <li><a href="#new-arrivals" className="hover:text-cream transition-colors">New Arrivals</a></li>
              <li><a href="#deals" className="hover:text-cream transition-colors">Spring Sale (Up to 40%)</a></li>
              <li><a href="#tailoring" className="hover:text-cream transition-colors">Custom Tailoring</a></li>
              <li><a href="#lookbook" className="hover:text-cream transition-colors">The Lookbook</a></li>
              <li><a href="#about" className="hover:text-cream transition-colors">Founder Story</a></li>
            </ul>
          </div>

          {/* Collections Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-semibold text-rose uppercase tracking-wider">
              Collections
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-cream-200/80">
              <li><a href="#shop" className="hover:text-cream transition-colors">Pure Kanjivaram Silks</a></li>
              <li><a href="#shop" className="hover:text-cream transition-colors">Embroidered Anarkalis</a></li>
              <li><a href="#shop" className="hover:text-cream transition-colors">Bespoke Bridal Lehengas</a></li>
              <li><a href="#shop" className="hover:text-cream transition-colors">Liquid Satin Evening Gowns</a></li>
              <li><a href="#shop" className="hover:text-cream transition-colors">Indo-Western Co-ords</a></li>
              <li><a href="#shop" className="hover:text-cream transition-colors">Handcrafted Kundan Jewels</a></li>
            </ul>
          </div>

          {/* Atelier & Hours Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-semibold text-rose uppercase tracking-wider">
              Flagship Atelier
            </h4>
            <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed">
              24, Rosewood Avenue, Indiranagar,<br />
              Bengaluru, Karnataka 560038, India
            </p>
            <p className="text-xs text-cream-200/90 font-medium">
              Phone: +91 98765 43210<br />
              Email: hello@zariyacouture.com
            </p>
            <div className="text-xs text-cream-200/70 pt-1">
              <p>Mon - Sat: 10:00 AM – 9:00 PM</p>
              <p>Sun: 11:00 AM – 7:00 PM</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Payment Badges & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-200/70">
          
          <div className="flex items-center gap-2">
            <span>© 2026 Zariya Couture. All rights reserved.</span>
            <span>•</span>
            <a href="#faq" className="hover:text-cream">Privacy Policy</a>
            <span>•</span>
            <a href="#faq" className="hover:text-cream">Terms of Service</a>
          </div>

          {/* Secure Payment Badges */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-cream-200/80 hidden sm:inline">100% Secure Payments:</span>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-cream font-bold">
              <span className="px-2 py-0.5 rounded bg-forest-dark border border-cream/20">UPI</span>
              <span className="px-2 py-0.5 rounded bg-forest-dark border border-cream/20">VISA</span>
              <span className="px-2 py-0.5 rounded bg-forest-dark border border-cream/20">MASTERCARD</span>
              <span className="px-2 py-0.5 rounded bg-forest-dark border border-cream/20">RUPAY</span>
            </div>
          </div>

          {/* Back to Top Pill Button */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest-dark hover:bg-forest-light text-cream text-xs font-medium transition-colors border border-cream/15 shadow-xs"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </footer>
  );
};
