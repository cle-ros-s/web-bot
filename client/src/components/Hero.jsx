import React, { useState } from 'react';
import { ArrowRight, Heart, Plus, ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';
import { LeafSprig, OliveBranch } from './BotanicalSVGs';
import { heroProduct } from '../data/products';
import { useShop } from '../context/ShopContext';

export const Hero = () => {
  const { addToCart, toggleWishlist, isProductInWishlist } = useShop();
  const [activeSlide, setActiveSlide] = useState(0);
  const isWishlisted = isProductInWishlist(heroProduct.id);

  const heroSlides = [
    {
      name: 'Sage Silk Draped Dress',
      price: '₹6,499',
      numericPrice: 6499,
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80',
      category: 'Pure Silk Fluted Dress'
    },
    {
      name: 'Kanjivaram Drape',
      price: '₹12,499',
      numericPrice: 12499,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
      category: 'Pure Mulberry Silk'
    },
    {
      name: 'Fluted Kurti Set',
      price: '₹3,299',
      numericPrice: 3299,
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80',
      category: 'Hand-dyed Chanderi'
    }
  ];

  const currentSlide = heroSlides[activeSlide];

  return (
    <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-cream" aria-label="Hero Introduction">
      {/* Delicate line-art leaf sprig on the left side of the hero */}
      <div className="absolute top-24 left-4 sm:left-12 pointer-events-none opacity-40 sm:opacity-80 z-0">
        <LeafSprig className="w-20 sm:w-28 h-36 sm:h-52 text-taupe-dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines, Subhead, CTA and 3 Trust Icons */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            {/* Small uppercase label with wide letter spacing */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-5 h-[1px] bg-forest/40"></span>
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-forest/90 uppercase font-sans">
                NEW SEASON COLLECTION
              </span>
            </div>

            {/* Headline: Serif + Italic Second Line */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-[4rem] text-charcoal leading-[1.12] tracking-tight font-medium">
              Live Beautifully.
              <br />
              <span className="italic font-normal text-forest">Dress Effortlessly.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-base sm:text-lg text-muted max-w-lg leading-relaxed font-normal">
              Curated styles, quality you love, delivered to your door. Hand-finished Indian craftsmanship tailored for modern celebrations.
            </p>

            {/* CTA Button: Forest-green pill */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#shop"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-cream bg-forest hover:bg-forest-hover rounded-full shadow-soft-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
              >
                <span>Shop Now</span>
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#tailoring"
                className="inline-flex items-center justify-center px-6 py-4 text-sm font-medium text-forest hover:text-charcoal bg-transparent hover:bg-taupe/30 rounded-full border border-forest/20 transition-all duration-300"
              >
                Custom Tailoring
              </a>
            </div>

            {/* Three Trust Icons below in pastel circular backgrounds (gold, sage, rose) */}
            <div className="mt-12 pt-8 border-t border-taupe/60 grid grid-cols-3 gap-3 sm:gap-6">
              {/* Trust 1: Free Shipping (Soft Gold) */}
              <div className="flex flex-col items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-gold/25 flex items-center justify-center text-charcoal">
                  <Truck className="w-5 h-5 text-[#8A6A1E]" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold text-charcoal">Free Shipping</h2>
                  <p className="text-[11px] sm:text-xs text-muted leading-tight mt-0.5">On orders over ₹2,999</p>
                </div>
              </div>

              {/* Trust 2: Secure Payment (Sage Green) */}
              <div className="flex flex-col items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-sage/35 flex items-center justify-center text-charcoal">
                  <ShieldCheck className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold text-charcoal">Secure Payment</h2>
                  <p className="text-[11px] sm:text-xs text-muted leading-tight mt-0.5">100% protected</p>
                </div>
              </div>

              {/* Trust 3: Easy Returns (Dusty Rose) */}
              <div className="flex flex-col items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-rose/40 flex items-center justify-center text-charcoal">
                  <RotateCcw className="w-5 h-5 text-[#8E4444]" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold text-charcoal">Easy Returns</h2>
                  <p className="text-[11px] sm:text-xs text-muted leading-tight mt-0.5">7-day return</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Model inside Rose Arch + Beige Backdrop + Olive Branches + Floating Glass Product Card */}
          <div className="lg:col-span-6 relative flex justify-center items-center mt-6 lg:mt-0">
            
            {/* Background Warm Beige Curved Shape */}
            <div 
              className="absolute -top-6 -right-6 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-taupe/60 filter blur-xs -z-10"
              aria-hidden="true"
            />

            {/* Overlapping Olive Botanical Leaf Illustrations (SVG) */}
            <div className="absolute -top-8 -right-8 sm:-right-12 z-20 pointer-events-none transform rotate-12">
              <OliveBranch className="w-40 sm:w-56 h-56 sm:h-72" />
            </div>

            {/* Main Arch Shape Container */}
            <div className="relative w-[300px] sm:w-[380px] md:w-[420px] h-[440px] sm:h-[540px] md:h-[580px] mx-auto">
              
              {/* Dusty Blush Pink Arch Frame */}
              <div className="absolute inset-0 bg-rose/85 arch-mask shadow-soft-lg overflow-hidden border-4 border-card/80">
                {/* Editorial Model Image */}
                <img
                  src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=900&q=85"
                  alt="Zariya Couture Model in Sage Linen Dress with Handcrafted Floral Accents"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                  loading="eager"
                  width="420"
                  height="580"
                />

                {/* Subtle bottom fade gradient */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/30 to-transparent pointer-events-none"></div>
              </div>

              {/* Floating Glass Product Card on the Right of Hero */}
              <div 
                className="absolute -bottom-6 -right-4 sm:-right-8 md:-right-10 z-30 w-52 sm:w-60 glass-panel rounded-3xl p-3.5 shadow-glass border border-card/80 transform hover:-translate-y-1 transition-transform duration-300"
              >
                {/* Product thumbnail + Wishlist toggle */}
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-cream-200 mb-3">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <button
                    onClick={() => toggleWishlist(heroProduct)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-card/90 backdrop-blur-xs flex items-center justify-center text-charcoal hover:text-rose-400 transition-colors shadow-xs"
                    aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose text-rose' : ''}`} />
                  </button>
                </div>

                {/* Product details */}
                <div className="space-y-1">
                  <p className="text-[10px] text-muted tracking-wider uppercase font-medium">{currentSlide.category}</p>
                  <h3 className="text-xs sm:text-sm font-semibold text-charcoal truncate">{currentSlide.name}</h3>
                  <p className="text-xs font-bold text-forest">{currentSlide.price}</p>
                </div>

                {/* Actions: "Add to Cart" Pill Button + "+" Quick-Add */}
                <div className="mt-3 flex items-center gap-1.5">
                  <button
                    onClick={() => addToCart({
                      id: `hero-${activeSlide}`,
                      name: currentSlide.name,
                      price: currentSlide.numericPrice,
                      image: currentSlide.image,
                      category: 'dresses'
                    })}
                    className="flex-1 py-2 px-3 text-[11px] font-semibold text-cream bg-forest hover:bg-forest-hover rounded-full transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Add to Cart</span>
                  </button>

                  <button
                    onClick={() => addToCart({
                      id: `hero-${activeSlide}`,
                      name: currentSlide.name,
                      price: currentSlide.numericPrice,
                      image: currentSlide.image,
                      category: 'dresses'
                    })}
                    className="w-8 h-8 rounded-full border border-forest/30 flex items-center justify-center text-forest hover:bg-forest hover:text-cream transition-colors"
                    aria-label="Quick add"
                    title="Quick add"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Carousel indicator dots */}
                <div className="mt-2.5 flex items-center justify-center gap-1.5">
                  {heroSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeSlide === idx ? 'w-4 bg-forest' : 'w-1.5 bg-taupe hover:bg-muted'
                      }`}
                      aria-label={`View slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
