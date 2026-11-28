import React, { useState } from 'react';
import { Search, X, ArrowRight, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';

export const SearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, setQuickViewProduct, addToCart } = useShop();
  const [query, setQuery] = useState('');

  if (!isSearchOpen) return null;

  const popularSearches = ['Kanjivaram Silk', 'Anarkali Kurti', 'Satin Gown', 'Tiered Dress', 'Bridal Lehenga', 'Indo-Western'];

  const results = query.trim() === ''
    ? []
    : products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.fabric.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6" role="dialog" aria-modal="true">
      <div 
        className="fixed inset-0 bg-charcoal/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative bg-card max-w-2xl mx-auto mt-12 rounded-3xl p-6 sm:p-8 shadow-2xl border border-taupe z-10 animate-fade-in">
        
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-taupe pb-4">
          <Search className="w-5 h-5 text-forest mr-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for sarees, lehengas, gowns, fabrics..."
            className="w-full bg-transparent text-sm sm:text-base text-charcoal placeholder-muted focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-muted hover:text-charcoal mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="text-xs font-semibold text-forest uppercase tracking-wider px-2 py-1 rounded hover:bg-taupe/30"
          >
            ESC
          </button>
        </div>

        {/* Popular Search Pills */}
        {query.trim() === '' && (
          <div className="mt-6">
            <p className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">
              Popular Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((term, i) => (
                <button
                  key={i}
                  onClick={() => setQuery(term)}
                  className="px-3.5 py-1.5 rounded-full bg-cream text-xs text-charcoal hover:bg-forest hover:text-cream transition-colors border border-taupe/60"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results List */}
        {query.trim() !== '' && (
          <div className="mt-6 max-h-[50vh] overflow-y-auto space-y-3">
            <p className="text-xs text-muted mb-2">
              Found {results.length} results for "{query}"
            </p>
            {results.length === 0 ? (
              <div className="text-center py-8 text-muted text-xs">
                No matching couture pieces found. Try searching for "silk", "kurti", or "lehenga".
              </div>
            ) : (
              results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    setIsSearchOpen(false);
                    setQuickViewProduct(product);
                  }}
                  className="p-2.5 rounded-2xl hover:bg-cream cursor-pointer transition-colors flex items-center justify-between border border-transparent hover:border-taupe"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-14 object-cover rounded-xl bg-cream-200"
                    />
                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-charcoal">
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-muted">
                        {product.fabric}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs sm:text-sm font-bold text-forest">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[10px] text-muted">
                      Click to view
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
};
