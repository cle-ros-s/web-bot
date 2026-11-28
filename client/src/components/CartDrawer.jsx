import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, Check, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    freeShippingThreshold,
    freeShippingProgress,
    showToast,
    triggerConfetti,
    openCartCheckout
  } = useShop();

  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountCode, setDiscountCode] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);

  const applyCoupon = (e) => {
    e.preventDefault();
    const clean = coupon.trim().toUpperCase();
    if (clean === 'ZARIYA40') {
      const discount = Math.round(cartSubtotal * 0.4);
      setAppliedDiscount(discount);
      setDiscountCode('ZARIYA40 (40% OFF)');
      showToast('Promo code ZARIYA40 applied! 40% OFF discount applied.', 'success');
      triggerConfetti();
    } else if (clean === 'WELCOME10') {
      const discount = Math.round(cartSubtotal * 0.1);
      setAppliedDiscount(discount);
      setDiscountCode('WELCOME10 (10% OFF)');
      showToast('Welcome code WELCOME10 applied! 10% OFF discount applied.', 'success');
      triggerConfetti();
    } else {
      showToast('Invalid promo code. Try ZARIYA40 or WELCOME10', 'error');
    }
  };

  const finalTotal = Math.max(0, cartSubtotal - appliedDiscount);

  const handleCheckout = () => {
    openCartCheckout();
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="cart-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-cream shadow-2xl flex flex-col justify-between animate-fade-in border-l border-taupe">
          
          {/* Header */}
          <div className="p-6 bg-card border-b border-taupe flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-forest/10 flex items-center justify-center text-forest">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 id="cart-title" className="font-serif text-lg font-medium text-charcoal">
                  Your Shopping Bag
                </h2>
                <p className="text-xs text-muted">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-cream text-charcoal transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="bg-cream-200/70 px-6 py-3 border-b border-taupe">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-charcoal flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-forest" />
                {cartSubtotal >= freeShippingThreshold ? (
                  <span className="text-forest font-semibold">You've unlocked Free Express Shipping!</span>
                ) : (
                  <span>
                    Add <strong className="text-forest">₹{(freeShippingThreshold - cartSubtotal).toLocaleString('en-IN')}</strong> for Free Shipping
                  </span>
                )}
              </span>
              <span className="text-[11px] font-bold text-forest">
                {Math.round(freeShippingProgress)}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-taupe/80 overflow-hidden">
              <div
                className="h-full bg-forest rounded-full transition-all duration-500 ease-out"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-card flex items-center justify-center text-muted mx-auto border border-taupe">
                  <ShoppingBag className="w-8 h-8 stroke-[1.2]" />
                </div>
                <h3 className="font-serif text-xl font-medium text-charcoal">
                  Your bag is currently empty
                </h3>
                <p className="text-xs text-muted max-w-xs mx-auto">
                  Discover our pure silk sarees, tailored Anarkalis, and handcrafted bridal collections.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-4 px-6 py-3 rounded-full bg-forest text-cream text-xs font-semibold hover:bg-forest-hover transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.cartId}
                  className="bg-card rounded-2xl p-3.5 border border-taupe/60 shadow-xs flex gap-3.5 items-center"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-cream-200 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-serif text-sm font-semibold text-charcoal truncate">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-muted hover:text-rose p-1 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[11px] text-muted truncate mt-0.5">
                      {item.selectedColor?.name || 'Standard'} • {item.selectedSize}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-bold text-forest">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>

                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-taupe rounded-full bg-cream">
                        <button
                          onClick={() => updateQuantity(item.cartId, -1)}
                          className="w-7 h-7 flex items-center justify-center text-charcoal hover:bg-taupe/50 rounded-full transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold text-charcoal">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartId, 1)}
                          className="w-7 h-7 flex items-center justify-center text-charcoal hover:bg-taupe/50 rounded-full transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-6 bg-card border-t border-taupe space-y-4">
              
              {/* Promo Code Input */}
              <form onSubmit={applyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Promo Code (e.g. ZARIYA40)"
                  className="flex-1 px-4 py-2.5 rounded-full bg-cream border border-taupe text-xs text-charcoal placeholder-muted focus:ring-2 focus:ring-forest focus:outline-none uppercase font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-full bg-forest text-cream text-xs font-semibold hover:bg-forest-hover transition-colors"
                >
                  Apply
                </button>
              </form>

              {appliedDiscount > 0 && (
                <div className="flex items-center justify-between text-xs text-rose-400 font-semibold bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100">
                  <span>Discount: {discountCode}</span>
                  <span>-₹{appliedDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Shipping</span>
                  <span>{cartSubtotal >= freeShippingThreshold ? 'FREE' : '₹250'}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-charcoal pt-2 border-t border-taupe/50">
                  <span>Estimated Total</span>
                  <span className="text-forest text-base">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full py-4 px-6 rounded-full bg-forest hover:bg-forest-hover text-cream text-xs sm:text-sm font-semibold transition-all duration-200 shadow-md hover:scale-[1.01] flex items-center justify-center gap-2 disabled:opacity-75"
              >
                {checkingOut ? (
                  <span className="inline-block w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Proceed to Secure Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-muted">
                🔒 256-bit Encrypted Checkout • RBI Authorized UPI & Cards
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
