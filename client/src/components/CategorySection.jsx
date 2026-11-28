import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { categories } from '../data/products';
import { useShop } from '../context/ShopContext';

export const CategorySection = () => {
  const { selectedCategory, filterCategory } = useShop();

  return (
    <section id="categories" className="py-10 bg-cream" aria-label="Product Categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* White rounded container matching reference design */}
        <div className="bg-card rounded-3xl sm:rounded-[32px] p-6 sm:p-10 shadow-soft border border-taupe/40">
          
          {/* Header with Title and "Browse all →" */}
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal font-medium">
                Shop by Category
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Handcrafted silken drapes, bridal heirlooms, and fusion silhouettes
              </p>
            </div>
            
            <button
              onClick={() => filterCategory('all', 'All Pieces')}
              className="group inline-flex items-center text-xs sm:text-sm font-semibold text-charcoal hover:text-forest transition-colors gap-1.5 focus:outline-none"
            >
              <span>Browse all</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 text-forest" />
            </button>
          </div>

          {/* 5 Circular Image Cards Grid / Horizontal Scroll on mobile */}
          <div className="flex sm:grid sm:grid-cols-5 gap-6 sm:gap-4 md:gap-6 overflow-x-auto pb-4 sm:pb-0 no-scrollbar snap-x">
            {categories.map((category) => {
              const isActive = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => filterCategory(category.id, category.name)}
                  className="group flex flex-col items-center text-center flex-shrink-0 w-36 sm:w-auto snap-center focus:outline-none cursor-pointer"
                  aria-pressed={isActive}
                >
                  {/* Circular image thumbnail with hover zoom & subtle ring */}
                  <div className={`relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden bg-cream-200 p-1 transition-all duration-300 ${
                    isActive
                      ? 'ring-4 ring-forest ring-offset-2 scale-105 shadow-md'
                      : 'ring-1 ring-taupe/80 group-hover:ring-2 group-hover:ring-rose group-hover:scale-105'
                  }`}>
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-out"
                        loading="lazy"
                      />
                    </div>

                    {/* Active check indicator */}
                    {isActive && (
                      <div className="absolute inset-0 bg-forest/20 flex items-center justify-center rounded-full pointer-events-none">
                        <span className="w-7 h-7 rounded-full bg-forest text-cream flex items-center justify-center shadow-md animate-scale-in">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </span>
                      </div>
                    )}

                    {/* Subtle hover overlay glow */}
                    <div className="absolute inset-0 rounded-full bg-forest/0 group-hover:bg-forest/10 transition-colors duration-300 pointer-events-none" />
                  </div>

                  {/* Name & Item count */}
                  <h3 className={`mt-4 text-sm sm:text-base font-semibold transition-colors ${
                    isActive ? 'text-forest font-bold' : 'text-charcoal group-hover:text-forest'
                  }`}>
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted mt-0.5 tracking-normal">
                    {category.itemCount}
                  </p>

                  {/* Active indicator dot */}
                  {isActive && (
                    <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-forest animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
