import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, User, ChevronDown } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { BrandEmblem } from './BotanicalSVGs';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, wishlist, setIsCartOpen, setIsWishlistOpen, setIsSearchOpen, setIsAppointmentOpen } = useShop();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', href: '#shop' },
    { name: 'Collections', href: '#categories' },
    { name: 'New Arrivals', href: '#new-arrivals' },
    { name: 'Deals', href: '#deals' },
    { name: 'About', href: '#about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-panel shadow-soft py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo on the left */}
            <a
              href="#"
              className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-lg p-1"
              aria-label="Zariya Couture Home"
            >
              <BrandEmblem className="w-5 h-5 sm:w-6 sm:h-6 text-forest transition-transform duration-500 group-hover:rotate-45" />
              <span className="font-serif tracking-[0.22em] text-xl sm:text-2xl font-semibold text-charcoal uppercase">
                ZARIYA
              </span>
            </a>

            {/* Centered Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-charcoal/80 hover:text-forest transition-colors duration-200 tracking-wide relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-forest after:transition-all hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
              <button
                type="button"
                onClick={() => setIsAppointmentOpen(true)}
                className="text-xs tracking-wider uppercase font-semibold text-forest bg-sage/20 hover:bg-sage/40 active:scale-95 px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer shadow-xs"
              >
                Book Styling
              </button>
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center space-x-4 sm:space-x-5">
              {/* Search Icon */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-charcoal/80 hover:text-forest p-1.5 rounded-full hover:bg-taupe/40 transition-colors focus:outline-none focus:ring-2 focus:ring-forest"
                aria-label="Search products"
              >
                <Search className="w-5 h-5 stroke-[1.75]" />
              </button>

              {/* Wishlist Icon */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative text-charcoal/80 hover:text-forest p-1.5 rounded-full hover:bg-taupe/40 transition-colors focus:outline-none focus:ring-2 focus:ring-forest"
                aria-label={`Wishlist, ${wishlist.length} saved items`}
              >
                <Heart className="w-5 h-5 stroke-[1.75]" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose text-forest text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Profile / Account */}
              <button
                onClick={() => setIsAppointmentOpen(true)}
                className="hidden sm:flex text-charcoal/80 hover:text-forest p-1.5 rounded-full hover:bg-taupe/40 transition-colors focus:outline-none focus:ring-2 focus:ring-forest"
                aria-label="My Account and Consultations"
                title="Book Consultation / Account"
              >
                <User className="w-5 h-5 stroke-[1.75]" />
              </button>

              {/* Cart Icon with Rose Count Badge */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-charcoal hover:text-forest p-1.5 rounded-full hover:bg-taupe/40 transition-colors focus:outline-none focus:ring-2 focus:ring-forest"
                aria-label={`Shopping bag with ${cartCount} items`}
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose text-forest text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs animate-scale-in">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-charcoal p-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="fixed inset-0 bg-charcoal/40 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div
          className={`fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-cream-50 shadow-2xl p-6 transition-transform duration-300 flex flex-col justify-between ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-taupe">
              <div className="flex items-center gap-2">
                <BrandEmblem className="w-5 h-5 text-forest" />
                <span className="font-serif tracking-[0.2em] text-lg font-semibold text-charcoal uppercase">
                  ZARIYA
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-full hover:bg-taupe/50 text-charcoal"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-xl text-charcoal hover:text-forest transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs text-muted font-sans uppercase tracking-widest">Explore</span>
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAppointmentOpen(true);
                }}
                className="w-full text-left font-serif text-xl text-forest hover:text-forest-dark transition-colors pt-2"
              >
                Book Styling Consultation →
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-taupe space-y-4">
            <div className="text-xs text-muted leading-relaxed">
              <p className="font-medium text-charcoal">Zariya Couture Flagship</p>
              <p>24, Rosewood Ave, Indiranagar, Bengaluru</p>
              <p className="mt-1 text-forest font-medium">+91 98765 43210</p>
            </div>
            <div className="flex gap-4 text-xs font-medium text-muted">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-forest">About Story</a>
              <span>•</span>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-forest">Help & FAQs</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
