import React from 'react';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { OfferBanner } from './components/OfferBanner';
import { NewArrivals } from './components/NewArrivals';
import { NewsletterBand } from './components/NewsletterBand';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { TailoringProcess } from './components/TailoringProcess';
import { LookbookGallery } from './components/LookbookGallery';
import { Testimonials } from './components/Testimonials';
import { AppointmentSection } from './components/AppointmentSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

// Drawers & Modals
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { CheckoutOrderModal } from './components/CheckoutOrderModal';
import { AppointmentModal } from './components/AppointmentModal';
import { SearchModal } from './components/SearchModal';
import { PromoPopup } from './components/PromoPopup';
import { FloatingActions } from './components/FloatingActions';

function AppContent() {
  return (
    <div className="min-h-screen bg-cream text-charcoal flex flex-col relative selection:bg-rose selection:text-forest">
      {/* 1. Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero */}
        <Hero />

        {/* 3. Shop by Category */}
        <CategorySection />

        {/* 4. Offer Banner */}
        <OfferBanner />

        {/* 5. New Arrivals */}
        <NewArrivals />

        {/* 6. Newsletter Band */}
        <NewsletterBand />

        {/* 7. Trust Strip */}
        <TrustStrip />

        {/* 8. About Us */}
        <AboutSection />

        {/* 9. Custom Tailoring Process */}
        <TailoringProcess />

        {/* 10. Lookbook Gallery */}
        <LookbookGallery />

        {/* 11. Testimonials */}
        <Testimonials />

        {/* 12. Appointment Booking Form */}
        <AppointmentSection />

        {/* 13. FAQ */}
        <FaqSection />

        {/* 14. Contact */}
        <ContactSection />
      </main>

      {/* 15. Footer */}
      <Footer />

      {/* Interactive Drawers & Overlays */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <CheckoutOrderModal />
      <AppointmentModal />
      <SearchModal />
      <PromoPopup />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
