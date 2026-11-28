import React, { useState } from 'react';
import { Eye, Heart, MessageCircle, X, ExternalLink } from 'lucide-react';
import { InstagramIcon } from './BotanicalSVGs';
import { lookbookItems, instagramFeed } from '../data/testimonials';

export const LookbookGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedLightbox, setSelectedLightbox] = useState(null);

  const categories = ['All', 'Heritage Festive', 'Bridal Couture', 'Indo-Western', 'Festive Dresses'];

  const filteredItems = activeCategory === 'All'
    ? lookbookItems
    : lookbookItems.filter(item => item.category === activeCategory);

  return (
    <section id="lookbook" className="py-20 bg-cream" aria-label="Editorial Lookbook & Gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest/80 font-sans block mb-2">
              EDITORIAL CURATION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-medium">
              The Lookbook
            </h2>
            <p className="mt-2 text-sm text-muted">
              Explore how our muses style Zariya across intimate rituals and grand destination galas.
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all ${
                  activeCategory === cat
                    ? 'bg-forest text-cream shadow-xs'
                    : 'bg-card text-muted hover:text-charcoal hover:bg-taupe/40 border border-taupe/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid with Lightbox Trigger */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedLightbox(item)}
              className="group relative rounded-3xl overflow-hidden bg-card shadow-soft hover:shadow-soft-lg cursor-pointer transition-all duration-500 border border-taupe/40 aspect-4/5"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-cream">
                <span className="text-[10px] font-semibold tracking-widest text-rose uppercase">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl font-medium mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-cream-200 mt-1 line-clamp-2">
                  {item.caption}
                </p>

                <div className="mt-4 flex items-center justify-between pt-3 border-t border-cream/20 text-xs">
                  <span className="flex items-center gap-1.5 text-rose">
                    <Heart className="w-4 h-4 fill-rose" />
                    <span>{item.likes}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-cream/90 hover:text-cream">
                    <span>View Look</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Feed Strip for @zariyacouture */}
        <div className="mt-20 pt-16 border-t border-taupe">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 text-center sm:text-left">
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-forest mb-1">
                <InstagramIcon className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-widest">ON INSTAGRAM</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-charcoal">
                Follow <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-forest hover:underline">@zariyacouture</a>
              </h3>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Tag your looks with #LiveBeautifullyZariya to be featured on our muse wall.
              </p>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card hover:bg-taupe/30 text-xs font-semibold text-charcoal border border-taupe transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-rose" />
              <span>Visit Instagram Feed</span>
            </a>
          </div>

          {/* 6 Square Grid Photos */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {instagramFeed.map((post) => (
              <a
                key={post.id}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square rounded-2xl overflow-hidden bg-cream-200 border border-taupe/40"
              >
                <img
                  src={post.image}
                  alt="Zariya Couture Instagram muse feature"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-forest/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-4 text-cream text-xs font-semibold">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-cream" />
                    <span>{post.likes}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 fill-cream" />
                    <span>{post.comments}</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedLightbox && (
        <div 
          className="fixed inset-0 z-50 bg-charcoal/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedLightbox(null)}
        >
          <div 
            className="bg-card rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl border border-taupe relative animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedLightbox(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-charcoal/60 hover:bg-charcoal text-cream flex items-center justify-center transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[70vh] overflow-hidden bg-cream-200">
              <img
                src={selectedLightbox.image}
                alt={selectedLightbox.title}
                className="w-full h-full object-cover max-h-[70vh]"
              />
            </div>

            <div className="p-6">
              <span className="text-[11px] font-semibold tracking-widest text-forest uppercase">
                {selectedLightbox.category}
              </span>
              <h3 className="font-serif text-2xl text-charcoal font-medium mt-1">
                {selectedLightbox.title}
              </h3>
              <p className="text-sm text-muted mt-2">
                {selectedLightbox.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
