export const categories = [
  {
    id: 'sarees',
    name: 'Sarees',
    itemCount: '120+ items',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
    description: 'Kanjivaram, Banarasi, Chanderi, and Pure Organza handcrafted drapes.'
  },
  {
    id: 'kurtis',
    name: 'Kurtis',
    itemCount: '98+ items',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80',
    description: 'Embroidered Anarkalis, A-lines, and casual handloom everyday wear.'
  },
  {
    id: 'lehengas-gowns',
    name: 'Lehengas & Gowns',
    itemCount: '150+ items',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80',
    description: 'Bespoke bridal lehengas and fluid evening satin gowns.'
  },
  {
    id: 'indo-western',
    name: 'Indo-Western',
    itemCount: '80+ items',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
    description: 'Contemporary capes, draped sets, and chic fusion silhouettes.'
  },
  {
    id: 'dresses',
    name: "Women's Dresses",
    itemCount: '110+ items',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80',
    description: 'Fluid flared silk dresses, festive tiered gowns, and floral evening silhouettes.'
  }
];

export const products = [
  {
    id: 'zar-001',
    name: 'Kanjivaram Silk Saree',
    category: 'sarees',
    price: 12499,
    originalPrice: 15999,
    rating: 4.9,
    reviewsCount: 84,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Forest Green & Gold', hex: '#1F4A3F' },
      { name: 'Dusty Rose Pink', hex: '#E3AEAE' },
      { name: 'Royal Crimson', hex: '#8B2635' }
    ],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    description: 'Exquisitely handwoven pure mulberry silk adorned with pure zari temple borders and delicate peacock motifs. Woven over 45 days by master weavers.',
    fabric: '100% Pure Mulberry Silk & Gold Zari',
    care: 'Strictly dry clean only. Preserve in pure cotton cloth.',
    inStock: true
  },
  {
    id: 'zar-002',
    name: 'Embroidered Anarkali Kurti',
    category: 'kurtis',
    price: 3299,
    originalPrice: 4299,
    rating: 4.8,
    reviewsCount: 62,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Sage Green', hex: '#A3B59A' },
      { name: 'Blush Cream', hex: '#F8F4EF' },
      { name: 'Powder Blue', hex: '#A9C4C9' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    description: 'Chanderi cotton Anarkali detailed with delicate Resham embroidery and scallop organza hemline. Perfect for festive mornings and intimate celebrations.',
    fabric: 'Pure Chanderi with Cotton Lining',
    care: 'Dry clean recommended or gentle hand wash.',
    inStock: true
  },
  {
    id: 'zar-003',
    name: 'Satin Evening Gown',
    category: 'lehengas-gowns',
    price: 7999,
    originalPrice: 9999,
    rating: 4.9,
    reviewsCount: 47,
    badge: 'Trending',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Dusty Rose', hex: '#E3AEAE' },
      { name: 'Emerald Forest', hex: '#1F4A3F' },
      { name: 'Midnight Navy', hex: '#1E2A38' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'Custom Fit'],
    description: 'Bias-cut liquid silk satin gown draped with an asymmetrical neckline and subtle cowl back. Designed to flow effortlessly with every step.',
    fabric: 'Heavy Crepe Silk Satin',
    care: 'Professional dry clean only.',
    inStock: true
  },
  {
    id: 'zar-004',
    name: 'Chanderi Dupatta Set',
    category: 'accessories',
    price: 2499,
    originalPrice: 3200,
    rating: 4.7,
    reviewsCount: 39,
    badge: 'Handcrafted',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Warm Taupe & Gold', hex: '#E6DDD2' },
      { name: 'Rose Petal', hex: '#E3AEAE' },
      { name: 'Olive Leaf', hex: '#6B7B4F' }
    ],
    sizes: ['Standard (2.5 meters)'],
    description: 'Feather-light handspun Chanderi dupatta featuring intricate Gota Patti hand-applique border and delicate tassel fringes.',
    fabric: 'Handspun Chanderi Silk Cotton',
    care: 'Dry clean only.',
    inStock: true
  },
  {
    id: 'zar-005',
    name: 'Floral Chiffon Tiered Dress',
    category: 'dresses',
    price: 4599,
    originalPrice: 6299,
    rating: 4.9,
    reviewsCount: 118,
    badge: 'Trending Dress',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Dusty Rose', hex: '#E3AEAE' },
      { name: 'Sage Green', hex: '#A3B59A' },
      { name: 'Warm Cream', hex: '#F8F4EF' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    description: 'Breezy multi-tiered chiffon dress adorned with delicate botanical florals, sheer bishop sleeves, and an adjustable fabric tie waist.',
    fabric: '100% Pure Silk Chiffon with Soft Modal Lining',
    care: 'Gentle hand wash or delicate dry clean.',
    inStock: true
  },
  {
    id: 'zar-006',
    name: 'Banarasi Royal Brocade Lehenga',
    category: 'lehengas-gowns',
    price: 24999,
    originalPrice: 29999,
    rating: 5.0,
    reviewsCount: 53,
    badge: 'Bridal Heritage',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Deep Crimson & Gold', hex: '#8B2635' },
      { name: 'Forest Green', hex: '#1F4A3F' },
      { name: 'Blush Rose', hex: '#E3AEAE' }
    ],
    sizes: ['Custom Tailored to Measurements'],
    description: 'Royal bridal ensemble with a 16-kali kalidar lehenga skirt woven in pure Katan silk, a custom padded blouse, and dual handcrafted organza dupattas.',
    fabric: 'Pure Katan Silk & Zardosi Hand Embroidery',
    care: 'Specialized bridal dry clean only.',
    inStock: true
  },
  {
    id: 'zar-007',
    name: 'Sage Organza Floral Saree',
    category: 'sarees',
    price: 8750,
    originalPrice: 10500,
    rating: 4.8,
    reviewsCount: 41,
    badge: 'New Season',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Sage Green', hex: '#A3B59A' },
      { name: 'Blush Powder', hex: '#E3AEAE' },
      { name: 'Warm Cream', hex: '#F8F4EF' }
    ],
    sizes: ['Free Size (6.3m with blouse piece)'],
    description: 'Sheer gossamer organza hand-painted with pastel botanical blooms and scalloped cutwork border in fine metallic thread.',
    fabric: 'Pure Silk Organza',
    care: 'Dry clean only.',
    inStock: true
  },
  {
    id: 'zar-008',
    name: 'Linen Indo-Western Co-ord Set',
    category: 'indo-western',
    price: 4890,
    originalPrice: 5990,
    rating: 4.7,
    reviewsCount: 29,
    badge: 'Contemporary',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Olive Green', hex: '#6B7B4F' },
      { name: 'Taupe Cream', hex: '#E6DDD2' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Breezy European flax linen asymmetrical tunic with wide-leg cropped trousers and a tailored fabric belt with brass buckle.',
    fabric: '100% Belgian Organic Flax Linen',
    care: 'Hand wash or dry clean. Iron while damp.',
    inStock: true
  }
];

export const heroProduct = {
  id: 'zar-hero',
  name: 'Sage Silk Draped Dress',
  category: 'dresses',
  price: 6499,
  originalPrice: 8999,
  image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80',
  rating: 4.9,
  badge: 'Signature Dress',
  inStock: true
};

export const heroFloatingProduct = heroProduct;
