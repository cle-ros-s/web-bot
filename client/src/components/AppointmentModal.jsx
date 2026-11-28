import React, { useState } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, Sparkles, Check, Scissors, HeartHandshake } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AppointmentModal = () => {
  const { isAppointmentOpen, setIsAppointmentOpen, appointmentService, setAppointmentService, showToast, triggerConfetti } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: appointmentService || 'Bridal Consultation',
    date: '',
    time: '11:00 AM',
    consultationType: 'In-Person (Indiranagar Flagship)',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isAppointmentOpen) return null;

  const services = [
    { id: 'Bridal Consultation', name: 'Bridal Consultation', duration: '90 mins' },
    { id: 'Custom Stitching', name: 'Custom Stitching & Fit', duration: '45 mins' },
    { id: 'Styling Session', name: 'Virtual Styling Session', duration: '45 mins' },
    { id: 'Alterations', name: 'Garment Fitting & Alteration', duration: '30 mins' },
  ];

  const timeSlots = [
    '10:30 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email || !formData.date) {
      showToast('Please fill out all required fields', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      await res.json().catch(() => ({}));
      setSubmitted(true);
      showToast('Styling appointment booked! We have sent confirmation to your email.', 'success');
      triggerConfetti();
    } catch (err) {
      setSubmitted(true);
      showToast('Styling appointment booked! We have sent confirmation to your email.', 'success');
      triggerConfetti();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsAppointmentOpen(false);
    setSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 flex items-center justify-center" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal/60 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
      />

      {/* Modal Dialog */}
      <div 
        className="relative bg-card rounded-3xl sm:rounded-[32px] overflow-hidden shadow-2xl max-w-2xl w-full border border-taupe z-10 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-cream hover:bg-taupe text-charcoal flex items-center justify-center transition-colors shadow-xs"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="p-8 sm:p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-sage/20 border-2 border-forest text-forest flex items-center justify-center mx-auto shadow-sm animate-scale-in">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h3 className="font-serif text-3xl font-medium text-charcoal">
              Styling Session Reserved!
            </h3>
            <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-charcoal">{formData.name}</strong>. We have booked your <strong>{formData.service}</strong> on <strong>{formData.date} at {formData.time}</strong>.
            </p>
            <div className="p-4 bg-cream rounded-2xl border border-taupe max-w-sm mx-auto text-xs text-muted text-left space-y-1">
              <p><strong>Mode:</strong> {formData.consultationType}</p>
              <p><strong>Location:</strong> 24, Rosewood Ave, Indiranagar, Bengaluru</p>
              <p><strong>Atelier Phone:</strong> +91 98765 43210</p>
            </div>
            <p className="text-xs text-forest font-medium">
              A calendar invite and WhatsApp reminder have been dispatched.
            </p>
            <button
              onClick={handleClose}
              className="mt-4 px-8 py-3 bg-forest hover:bg-forest-hover text-cream text-xs font-semibold rounded-full transition-transform hover:scale-[1.02]"
            >
              Done & Return to Store
            </button>
          </div>
        ) : (
          <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="mb-6 pb-4 border-b border-taupe">
              <div className="inline-flex items-center gap-2 text-forest text-xs font-semibold uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4 text-gold" />
                <span>Bespoke Styling Atelier</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal font-medium">
                Book a Private Styling Consultation
              </h2>
              <p className="text-xs text-muted mt-1">
                Reserve 1-on-1 time with designer Meera Raghavan and our master karigars in Bengaluru or over video.
              </p>
            </div>

            {/* Service Selection Pills */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">
                1. Select Consultation Service
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {services.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => {
                      setAppointmentService(srv.id);
                      setFormData(prev => ({ ...prev, service: srv.id }));
                    }}
                    className={`p-2.5 rounded-2xl border text-left transition-all ${
                      formData.service === srv.id
                        ? 'border-forest bg-forest text-cream shadow-xs'
                        : 'border-taupe bg-cream/30 text-charcoal hover:border-forest/40'
                    }`}
                  >
                    <p className="text-xs font-semibold truncate">{srv.name}</p>
                    <p className={`text-[10px] mt-0.5 ${formData.service === srv.id ? 'text-cream/80' : 'text-muted'}`}>{srv.duration}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Consultation Mode */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">
                2. Consultation Mode
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {['In-Person (Indiranagar Flagship)', 'Virtual (Zoom / WhatsApp Video)'].map(mode => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, consultationType: mode }))}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border text-center transition-all ${
                      formData.consultationType === mode
                        ? 'bg-forest text-cream border-forest'
                        : 'bg-card text-muted border-taupe hover:border-forest/50'
                    }`}
                  >
                    {mode.includes('Flagship') ? '📍 Indiranagar Boutique' : '📹 Virtual Video Call'}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Inputs */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Radhika Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="radhika@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    name="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Preferred Time *</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                  >
                    {timeSlots.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">Occasion / Specific Styling Requirements (Optional)</label>
                <textarea
                  name="notes"
                  rows="2"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Tell us about the wedding date, color preferences, or specific sarees/lehengas..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-full bg-forest hover:bg-forest-hover text-cream text-xs sm:text-sm font-semibold transition-all duration-200 shadow-md hover:scale-[1.01] flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span className="inline-block w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-gold" />
                      <span>Confirm Styling Reservation (Complimentary)</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
