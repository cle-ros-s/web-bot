import React, { useState } from 'react';
import { X, Check, Copy, CheckCircle, ShieldCheck, Truck, Sparkles, CreditCard, ArrowRight, Download, PackageCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CheckoutOrderModal = () => {
  const { isCheckoutOpen, checkoutItems, completedOrder, confirmOrder, closeCheckout, showToast, triggerConfetti } = useShop();

  const [customer, setCustomer] = useState({
    name: 'Ananya Sharma',
    phone: '+91 98765 43210',
    email: 'ananya@example.com',
    address: 'Flat 402, Lotus Residency, 12th Main, Indiranagar',
    city: 'Bengaluru',
    pincode: '560038'
  });

  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [copiedOrderId, setCopiedOrderId] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCheckoutOpen) return null;

  const totalAmount = checkoutItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!customer.name || !customer.phone || !customer.address || !customer.city || !customer.pincode) {
      showToast('Please fill out all delivery address fields', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      confirmOrder(customer, paymentMethod);
      setIsSubmitting(false);
    }, 600);
  };

  const handleCopyId = () => {
    if (completedOrder) {
      navigator.clipboard.writeText(completedOrder.orderId);
      setCopiedOrderId(true);
      showToast(`Order ID #${completedOrder.orderId} copied!`, 'success');
      setTimeout(() => setCopiedOrderId(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 flex items-center justify-center" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal/60 backdrop-blur-xs transition-opacity"
        onClick={closeCheckout}
      />

      {/* Modal Card */}
      <div 
        className="relative bg-card rounded-3xl sm:rounded-[32px] overflow-hidden shadow-2xl max-w-2xl w-full border border-taupe z-10 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeCheckout}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-cream hover:bg-taupe text-charcoal flex items-center justify-center transition-colors shadow-xs"
          aria-label="Close checkout modal"
        >
          <X className="w-5 h-5" />
        </button>

        {completedOrder ? (
          /* ================= SUCCESS CONFIRMATION SCREEN ================= */
          <div className="p-6 sm:p-10 text-center">
            
            {/* Animated Celebration Icon */}
            <div className="w-20 h-20 rounded-full bg-sage/20 border-2 border-forest flex items-center justify-center mx-auto text-forest mb-4 shadow-sm animate-scale-in">
              <Check className="w-10 h-10 stroke-[2.5]" />
            </div>

            {/* Exactly requested phrases */}
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-medium">
              Thanks for purchasing!
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted max-w-md mx-auto">
              Your order has been officially confirmed and is now being hand-finished by our master karigars in Bengaluru.
            </p>

            {/* Order ID Banner */}
            <div className="mt-6 p-4 rounded-2xl bg-cream border border-taupe max-w-md mx-auto flex items-center justify-between shadow-xs">
              <div className="text-left">
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">
                  YOUR ORDER NUMBER
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold text-forest tracking-wider">
                  #{completedOrder.orderId}
                </span>
              </div>

              <button
                onClick={handleCopyId}
                className="px-3.5 py-1.5 rounded-full bg-forest text-cream text-xs font-medium hover:bg-forest-hover transition-colors flex items-center gap-1.5 shadow-xs"
                title="Copy Order ID"
              >
                {copiedOrderId ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-sage" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>

            {/* Items Purchased Summary */}
            <div className="mt-6 text-left bg-cream/50 rounded-2xl p-4 border border-taupe/60 max-w-md mx-auto space-y-3">
              <div className="flex items-center justify-between text-xs text-muted pb-2 border-b border-taupe/40 font-medium">
                <span>Items ({completedOrder.items.length})</span>
                <span>Total Paid: <strong className="text-forest text-sm font-bold">₹{completedOrder.totalAmount.toLocaleString('en-IN')}</strong></span>
              </div>

              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {completedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-14 object-cover rounded-xl bg-cream-200 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-xs font-semibold text-charcoal truncate">{item.name}</p>
                      <p className="text-[10px] text-muted">
                        Qty: {item.quantity} • {item.selectedColor?.name || 'Standard'} • {item.selectedSize}
                      </p>
                      <p className="text-xs font-bold text-forest mt-0.5">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-taupe/40 text-[11px] text-muted space-y-1">
                <p><strong>Delivery To:</strong> {completedOrder.customer.name}, {completedOrder.customer.address}, {completedOrder.customer.city} - {completedOrder.customer.pincode}</p>
                <p><strong>Payment Mode:</strong> {completedOrder.paymentMethod} (Confirmed)</p>
                <p className="text-forest font-medium">Estimated Delivery: 3 to 5 business days with insured courier.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={closeCheckout}
                className="px-7 py-3 bg-forest hover:bg-forest-hover text-cream text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:scale-[1.02]"
              >
                Continue Shopping
              </button>

              <button
                onClick={handlePrint}
                className="px-5 py-3 bg-cream hover:bg-taupe/30 border border-taupe text-charcoal text-xs sm:text-sm font-medium rounded-full transition-colors flex items-center gap-1.5"
              >
                <Download className="w-4 h-4 text-forest" />
                <span>Save Receipt</span>
              </button>
            </div>

          </div>
        ) : (
          /* ================= ORDER DETAILS & CONFIRM FORM ================= */
          <div className="p-6 sm:p-8">
            
            {/* Header */}
            <div className="mb-6 pb-4 border-b border-taupe">
              <div className="inline-flex items-center gap-2 text-forest text-xs font-semibold uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4 text-forest" />
                <span>Express Direct Checkout</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal font-medium">
                Confirm Your Order
              </h2>
            </div>

            {/* Selected Items Strip */}
            <div className="mb-6 p-4 rounded-2xl bg-cream border border-taupe/80 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-charcoal">
                <span>Selected Items ({checkoutItems.length})</span>
                <span className="text-forest font-bold">Total: ₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>

              <div className="space-y-2.5 max-h-36 overflow-y-auto pr-1">
                {checkoutItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-14 object-cover rounded-xl bg-cream-200 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-xs sm:text-sm font-semibold text-charcoal truncate">{item.name}</h4>
                      <p className="text-[11px] text-muted">
                        Qty: {item.quantity} • {item.selectedColor?.name || 'Standard'} • {item.selectedSize}
                      </p>
                      <p className="text-xs font-bold text-forest">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-taupe/50 flex items-center justify-between text-xs text-muted">
                <span className="flex items-center gap-1 text-forest font-medium">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Free Insured Express Delivery Included</span>
                </span>
                <span className="text-[11px] uppercase font-bold text-sage-400">FREE</span>
              </div>
            </div>

            {/* Delivery Details Form */}
            <form onSubmit={handleConfirm} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                    placeholder="e.g. Ananya Sharma"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">Delivery Street Address *</label>
                <input
                  type="text"
                  required
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                  placeholder="House / Apartment no., Street, Area"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                    placeholder="Bengaluru"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Pincode *</label>
                  <input
                    type="text"
                    required
                    value={customer.pincode}
                    onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                    placeholder="560038"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1.5">Payment Method</label>
                <div className="grid grid-cols-3 gap-2">
                  {['UPI', 'Cash on Delivery', 'Card'].map(m => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                        paymentMethod === m
                          ? 'border-forest bg-forest text-cream shadow-xs'
                          : 'border-taupe bg-card text-muted hover:border-forest/40'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-full bg-forest hover:bg-forest-hover text-cream text-xs sm:text-sm font-semibold transition-all duration-200 shadow-md hover:scale-[1.01] flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span className="inline-block w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-gold" />
                      <span>Confirm Order • ₹{totalAmount.toLocaleString('en-IN')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-muted mt-2">
                  🔒 100% Risk-Free Purchase • 7-Day Hassle-Free Returns
                </p>
              </div>

            </form>

          </div>
        )}

      </div>
    </div>
  );
};
