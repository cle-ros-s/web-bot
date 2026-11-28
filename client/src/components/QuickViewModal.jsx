import React, { useState } from 'react';
import { X, Heart, Star, ShoppingBag, ShieldCheck, Scissors, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const QuickViewModal = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, openBuyNow, toggleWishlist, isProductInWishlist, setIsAppointmentOpen } = useShop();

  if (!quickViewProduct) return null;

  const [selectedColor, setSelectedColor] = useState(quickViewProduct.colors[0]);
  const [selectedSize, setSelectedSize] = useState(quickViewProduct.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const isWishlisted = isProductInWishlist(quickViewProduct.id);

  const handleAdd = () => {
    addToCart(quickViewProduct, selectedColor, selectedSize, quantity);
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 flex items-center justify-center" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal/60 backdrop-blur-xs transition-opacity"
        onClick={() => setQuickViewProduct(null)}
      />

      {/* Modal Dialog */}
      <div 
        className="relative bg-card rounded-3xl sm:rounded-[32px] overflow-hidden shadow-2xl max-w-3xl w-full border border-taupe z-10 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-cream hover:bg-taupe text-charcoal flex items-center justify-center transition-colors shadow-xs"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[480px]">
          
          {/* Image side */}
          <div className="md:col-span-5 bg-cream-200 relative aspect-3/4 md:aspect-auto">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
            />
            {quickViewProduct.badge && (
              <span className="absolute top-4 left-4 bg-card/95 text-forest text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                {quickViewProduct.badge}
              </span>
            )}
          </div>

          {/* Details side */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Rating */}
              <div className="flex items-center gap-1.5 text-gold mb-2">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <span className="text-xs font-bold text-charcoal">{quickViewProduct.rating}</span>
                <span className="text-xs text-muted">({quickViewProduct.reviewCount} customer reviews)</span>
              </div>

              {/* Title & Price */}
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                {quickViewProduct.name}
              </h3>

              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-xl sm:text-2xl font-bold text-forest">
                  ₹{quickViewProduct.price.toLocaleString('en-IN')}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-sm text-muted line-through">
                    ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {quickViewProduct.discount && (
                  <span className="text-xs font-semibold text-rose-400 bg-rose-50 px-2.5 py-0.5 rounded-full">
                    {quickViewProduct.discount}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="mt-4 text-xs sm:text-sm text-muted leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Fabric & Care Specs */}
              <div className="mt-4 p-3 bg-cream/70 rounded-2xl text-xs space-y-1 border border-taupe/50">
                <p><strong className="text-charcoal">Fabric:</strong> {quickViewProduct.fabric}</p>
                <p><strong className="text-charcoal">Care:</strong> {quickViewProduct.care}</p>
              </div>

              {/* Color Selector */}
              <div className="mt-5">
                <label className="block text-xs font-semibold text-charcoal mb-2">
                  Colorway: <span className="text-forest font-medium">{selectedColor.name}</span>
                </label>
                <div className="flex items-center gap-2">
                  {quickViewProduct.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(c)}
                      className={`w-6 h-6 rounded-full transition-transform ${
                        selectedColor.name === c.name ? 'scale-125 ring-2 ring-forest ring-offset-2' : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-charcoal">Select Size</label>
                  <button
                    onClick={() => {
                      setQuickViewProduct(null);
                      setIsAppointmentOpen(true);
                    }}
                    className="text-[11px] text-forest underline hover:text-forest-dark"
                  >
                    Custom Measurements?
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                        selectedSize === s
                          ? 'border-forest bg-forest text-cream'
                          : 'border-taupe bg-card text-charcoal hover:border-forest/50'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions: Buy Now, Add to Bag & Wishlist */}
            <div className="mt-6 pt-6 border-t border-taupe/60 space-y-2.5">
              <div className="flex items-center gap-2.5">
                {/* Buy Now Button */}
                <button
                  onClick={() => openBuyNow(quickViewProduct, selectedColor, selectedSize, quantity)}
                  className="flex-1 py-3.5 px-6 rounded-full bg-forest hover:bg-forest-hover text-cream text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:scale-[1.01]"
                >
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span>Buy Now</span>
                </button>

                {/* Add to Shopping Bag Button */}
                <button
                  onClick={handleAdd}
                  className="flex-1 py-3.5 px-4 rounded-full bg-cream hover:bg-taupe/40 text-charcoal border border-taupe text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-forest" />
                  <span>Add to Bag</span>
                </button>

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(quickViewProduct)}
                  className={`w-12 h-12 rounded-full border border-taupe flex items-center justify-center transition-colors flex-shrink-0 ${
                    isWishlisted ? 'bg-rose/20 text-rose border-rose' : 'hover:bg-cream text-charcoal'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose' : ''}`} />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
