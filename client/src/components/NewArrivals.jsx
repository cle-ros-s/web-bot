import React, { useState } from 'react';
import { ArrowRight, Heart, Eye, ShoppingBag, Star, Sparkles } from 'lucide-react';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';

// Reusable Product Card Component
const ProductCard = ({ product }) => {
  const { toggleWishlist, isProductInWishlist, setQuickViewProduct, openBuyNow } = useShop();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const isWishlisted = isProductInWishlist(product.id);

  return (
    <div className="group bg-card rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between border border-taupe/40 relative">
      <div>
        {/* Image Container with Badges & Hover Controls */}
        <div className="relative aspect-3/4 rounded-xl sm:rounded-2xl overflow-hidden bg-cream-200 mb-3.5">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />

          {/* Tag / Badge */}
          {product.badge && (
            <span className="absolute top-2.5 left-2.5 bg-card/95 text-forest text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs backdrop-blur-xs">
              {product.badge}
            </span>
          )}

          {/* Wishlist Heart Button */}
          <button
            onClick={() => toggleWishlist(product)}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-card/90 backdrop-blur-xs flex items-center justify-center text-charcoal hover:text-rose transition-colors shadow-xs"
            aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose text-rose' : ''}`} />
          </button>

          {/* Hover Actions Bar */}
          <div className="absolute inset-x-2 bottom-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={() => setQuickViewProduct(product)}
              className="flex-1 py-2 px-1.5 bg-card/95 hover:bg-card text-charcoal text-[11px] font-medium rounded-xl shadow-md backdrop-blur-xs flex items-center justify-center gap-1 transition-colors"
              title="Quick View"
            >
              <Eye className="w-3.5 h-3.5 text-muted" />
              <span className="hidden sm:inline">View</span>
            </button>

            <button
              onClick={() => openBuyNow(product, selectedColor, product.sizes[0], 1)}
              className="flex-1 py-2 px-2 bg-forest hover:bg-forest-hover text-cream text-[11px] font-semibold rounded-xl shadow-md flex items-center justify-center gap-1 transition-colors"
              title="Buy Now"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>

        {/* Rating display */}
        <div className="flex items-center gap-1 mb-1">
          <div className="flex text-gold">
            <Star className="w-3 h-3 fill-gold text-gold" />
          </div>
          <span className="text-[11px] text-muted font-medium">{product.rating}</span>
          <span className="text-[10px] text-muted/70">({product.reviewCount})</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-sm sm:text-base font-semibold text-charcoal truncate group-hover:text-forest transition-colors">
          {product.name}
        </h3>

        {/* Price */}
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-sm sm:text-base font-bold text-forest">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>

      {/* Color Swatch Dots */}
      <div className="mt-3 pt-2 border-t border-taupe/40 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {product.colors.map((color, i) => (
            <button
              key={i}
              onClick={() => setSelectedColor(color)}
              className={`w-3.5 h-3.5 rounded-full transition-transform ${
                selectedColor.name === color.name ? 'scale-125 ring-1 ring-charcoal' : 'hover:scale-110'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
              aria-label={`Color ${color.name}`}
            />
          ))}
        </div>

        <span className="text-[10px] text-muted font-medium uppercase tracking-wider">
          {product.sizes[0]?.split(' ')[0]}
        </span>
      </div>
    </div>
  );
};

export const NewArrivals = () => {
  const {
    selectedCategory,
    setSelectedCategory
  } = useShop();

  const categoriesFilter = [
    { id: 'all', name: 'All Pieces' },
    { id: 'sarees', name: 'Sarees' },
    { id: 'kurtis', name: 'Kurtis' },
    { id: 'lehengas-gowns', name: 'Lehengas' },
    { id: 'indo-western', name: 'Indo-Western' },
    { id: 'dresses', name: "Women's Dresses" },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory || (selectedCategory === 'dresses' && (p.category === 'dresses' || p.category === 'lehengas-gowns')));

  return (
    <section id="shop" className="py-16 bg-cream scroll-mt-20" aria-label="New Arrivals Collection">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header: Title and View all link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest/80 font-sans block mb-2">
              FRESH OFF THE HANDLOOMS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-medium">
              New Arrivals & Catalog
            </h2>
            {selectedCategory !== 'all' && (
              <p className="text-xs text-forest font-medium mt-1">
                Filtering by: <strong className="uppercase tracking-wider">{categoriesFilter.find(c => c.id === selectedCategory)?.name}</strong>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="ml-2 underline text-muted hover:text-charcoal"
                >
                  (Reset to All)
                </button>
              </p>
            )}
          </div>

          <div className="flex items-center gap-6">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {categoriesFilter.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-forest text-cream shadow-xs'
                      : 'bg-card text-muted hover:text-charcoal hover:bg-taupe/40 border border-taupe/60'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <button
              onClick={() => setSelectedCategory('all')}
              className="hidden sm:inline-flex items-center text-sm font-semibold text-charcoal hover:text-forest transition-colors gap-1.5 whitespace-nowrap"
            >
              <span>View all</span>
              <ArrowRight className="w-4 h-4 text-forest" />
            </button>
          </div>
        </div>

        {/* Product Cards Row */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-3xl border border-taupe/60 p-8">
            <p className="font-serif text-xl text-charcoal">No products currently listed in this category</p>
            <p className="text-xs text-muted mt-1">Check back soon or explore our full collection</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-4 px-6 py-2.5 rounded-full bg-forest text-cream text-xs font-semibold hover:bg-forest-hover"
            >
              Browse All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Mobile View all button */}
        {selectedCategory !== 'all' && (
          <div className="mt-8 text-center sm:hidden">
            <button
              onClick={() => setSelectedCategory('all')}
              className="inline-flex items-center justify-center px-6 py-3 text-xs font-semibold text-forest bg-card border border-forest/30 rounded-full"
            >
              <span>View All Collection</span>
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
