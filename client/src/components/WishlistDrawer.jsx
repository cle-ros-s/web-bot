import React from 'react';
import { X, Heart, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';

export const WishlistDrawer = () => {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist, addToCart } = useShop();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="wishlist-title" role="dialog" aria-modal="true">
      <div 
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-xs transition-opacity"
        onClick={() => setIsWishlistOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-cream shadow-2xl flex flex-col justify-between animate-fade-in border-l border-taupe">
          
          {/* Header */}
          <div className="p-6 bg-card border-b border-taupe flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-rose/20 flex items-center justify-center text-rose">
                <Heart className="w-4 h-4 fill-rose" />
              </div>
              <div>
                <h2 id="wishlist-title" className="font-serif text-lg font-medium text-charcoal">
                  Saved Pieces ({wishlist.length})
                </h2>
                <p className="text-xs text-muted">Curated wishlist of your favorites</p>
              </div>
            </div>

            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full hover:bg-cream text-charcoal transition-colors"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistedProducts.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-card flex items-center justify-center text-muted mx-auto border border-taupe">
                  <Heart className="w-8 h-8 stroke-[1.2]" />
                </div>
                <h3 className="font-serif text-xl font-medium text-charcoal">
                  Your wishlist is empty
                </h3>
                <p className="text-xs text-muted max-w-xs mx-auto">
                  Click the heart icon on any saree or gown to save it for upcoming festivities.
                </p>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="mt-4 px-6 py-3 rounded-full bg-forest text-cream text-xs font-semibold hover:bg-forest-hover transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-card rounded-2xl p-3.5 border border-taupe/60 shadow-xs flex gap-3.5 items-center"
                >
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-cream-200 flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-serif text-sm font-semibold text-charcoal truncate">
                        {product.name}
                      </h4>
                      <button
                        onClick={() => toggleWishlist(product)}
                        className="text-muted hover:text-rose p-1 transition-colors"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs font-bold text-forest mt-1">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() => {
                          addToCart(product);
                          toggleWishlist(product);
                        }}
                        className="flex-1 py-1.5 px-3 bg-forest hover:bg-forest-hover text-cream text-xs font-medium rounded-full transition-colors flex items-center justify-center gap-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistedProducts.length > 0 && (
            <div className="p-6 bg-card border-t border-taupe">
              <button
                onClick={() => {
                  wishlistedProducts.forEach(p => addToCart(p));
                  setIsWishlistOpen(false);
                }}
                className="w-full py-3.5 px-6 rounded-full bg-forest text-cream text-xs sm:text-sm font-semibold hover:bg-forest-hover transition-colors flex items-center justify-center gap-2"
              >
                <span>Move All to Shopping Bag</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
