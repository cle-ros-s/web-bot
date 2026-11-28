import React, { createContext, useContext, useState, useEffect } from 'react';
import { products, heroProduct } from '../data/products';
import confetti from 'canvas-confetti';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  // Cart state persisted in localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('zariya_cart');
      return saved ? JSON.parse(saved) : [
        {
          ...products[0],
          cartId: `${products[0].id}-Forest Green-Free Size (Includes 0.8m Blouse Piece)`,
          quantity: 1,
          selectedColor: products[0].colors[0],
          selectedSize: products[0].sizes[0]
        },
        {
          ...heroProduct,
          cartId: `${heroProduct.id}-Sage-M`,
          quantity: 1,
          selectedColor: { name: 'Sage Green', hex: '#A3B59A' },
          selectedSize: 'M'
        }
      ];
    } catch (e) {
      return [];
    }
  });

  // Wishlist state persisted in localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('zariya_wishlist');
      return saved ? JSON.parse(saved) : [products[1].id, products[2].id];
    } catch (e) {
      return [];
    }
  });

  // UI Drawer / Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [appointmentService, setAppointmentService] = useState('Bridal Consultation');
  const [toast, setToast] = useState(null);

  // Checkout & Order Confirmation states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [completedOrder, setCompletedOrder] = useState(null);

  // Global Category Filter
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filterCategory = (categoryId, categoryName = '') => {
    setSelectedCategory(categoryId);
    const target = document.getElementById('shop') || document.getElementById('new-arrivals');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    if (categoryName && categoryId !== 'all') {
      showToast(`Showing ${categoryName} collection`, 'info');
    }
  };

  // Sync with LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('zariya_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('zariya_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Cart operations
  const addToCart = (product, color = null, size = null, quantity = 1) => {
    const selectedColor = color || (product.colors ? product.colors[0] : null);
    const selectedSize = size || (product.sizes ? product.sizes[0] : 'Standard');
    const colorKey = selectedColor ? (selectedColor.name || selectedColor) : 'default';
    const cartId = `${product.id}-${colorKey}-${selectedSize}`;

    setCart(prevCart => {
      const existing = prevCart.find(item => item.cartId === cartId);
      if (existing) {
        return prevCart.map(item =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, cartId, selectedColor, selectedSize, quantity }];
    });

    showToast(`Added "${product.name}" to your bag`, 'success');
  };

  const updateQuantity = (cartId, delta) => {
    setCart(prevCart =>
      prevCart
        .map(item => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (cartId) => {
    setCart(prevCart => prevCart.filter(item => item.cartId !== cartId));
    showToast('Item removed from your bag', 'info');
  };

  // Wishlist operations
  const toggleWishlist = (product) => {
    const isInWishlist = wishlist.includes(product.id);
    if (isInWishlist) {
      setWishlist(prev => prev.filter(id => id !== product.id));
      showToast(`Removed from your wishlist`, 'info');
    } else {
      setWishlist(prev => [...prev, product.id]);
      showToast(`Saved to your wishlist`, 'success');
    }
  };

  const isProductInWishlist = (productId) => wishlist.includes(productId);

  // Cart Totals
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const freeShippingThreshold = 2999;
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Trigger celebration confetti
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#1F4A3F', '#E3AEAE', '#E8C77A', '#A3B59A']
      });
    } catch (e) {
      // safe fallback
    }
  };

  // Buy Now flow
  const openBuyNow = (product, color = null, size = null, quantity = 1) => {
    const selectedColor = color || (product.colors ? product.colors[0] : null);
    const selectedSize = size || (product.sizes ? product.sizes[0] : 'Standard');
    setCheckoutItems([{
      ...product,
      cartId: `${product.id}-buynow-${Date.now()}`,
      selectedColor,
      selectedSize,
      quantity,
      price: product.price
    }]);
    setQuickViewProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const openCartCheckout = () => {
    if (cart.length === 0) {
      showToast('Your shopping bag is empty', 'info');
      return;
    }
    setCheckoutItems(cart);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const confirmOrder = (customerDetails, paymentMethod = 'UPI') => {
    const orderId = `ZAR-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalAmount = checkoutItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const newOrder = {
      orderId,
      items: [...checkoutItems],
      customer: customerDetails,
      paymentMethod,
      totalAmount,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setCompletedOrder(newOrder);

    // If items were from cart, clear cart
    const isFromCart = cart.some(c => checkoutItems.some(item => item.id === c.id));
    if (isFromCart) {
      setCart([]);
    }

    triggerConfetti();
    showToast(`Order confirmed! Order ID: #${orderId}`, 'success');

    // Save order history in localStorage
    try {
      const prevOrders = JSON.parse(localStorage.getItem('zariya_orders') || '[]');
      localStorage.setItem('zariya_orders', JSON.stringify([newOrder, ...prevOrders]));
    } catch (e) {
      console.error(e);
    }

    return newOrder;
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        freeShippingThreshold,
        freeShippingProgress,
        wishlist,
        addToCart,
        updateQuantity,
        removeFromCart,
        toggleWishlist,
        isProductInWishlist,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen,
        quickViewProduct,
        setQuickViewProduct,
        isAppointmentOpen,
        setIsAppointmentOpen,
        appointmentService,
        setAppointmentService,
        toast,
        showToast,
        triggerConfetti,
        // Checkout & Buy Now
        isCheckoutOpen,
        setIsCheckoutOpen,
        checkoutItems,
        completedOrder,
        openBuyNow,
        openCartCheckout,
        confirmOrder,
        closeCheckout,
        // Category Filter
        selectedCategory,
        setSelectedCategory,
        filterCategory
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
