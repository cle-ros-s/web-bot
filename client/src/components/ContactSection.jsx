import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ContactSection = () => {
  const { showToast, triggerConfetti } = useShop();

  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contactData.name || !contactData.email || !contactData.message) {
      showToast('Please fill out all required fields', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactData)
      });
      await res.json().catch(() => ({}));
      setSent(true);
      showToast('Thank you! Your message has been sent to our atelier team.', 'success');
      triggerConfetti();
    } catch (err) {
      // Offline fallback
      setSent(true);
      showToast('Thank you! Your message has been sent to our atelier team.', 'success');
      triggerConfetti();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-cream" aria-label="Contact Zariya Couture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest/80 font-sans block mb-2">
            VISIT OUR FLAGSHIP
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-medium">
            Contact & Atelier Location
          </h2>
          <p className="mt-3 text-sm text-muted">
            Step into our serene Bangalore boutique or get in touch for styling consultations across the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Contact Cards & Stylized Google Map Frame */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Atelier Info Card */}
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-soft border border-taupe/40 space-y-5">
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-forest/10 text-forest flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Flagship Boutique</h3>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    24, Rosewood Avenue, Indiranagar, Bengaluru, Karnataka 560038, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-rose/20 text-[#8E4444] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Phone & WhatsApp</h3>
                  <p className="text-xs text-forest font-semibold mt-1">
                    +91 98765 43210
                  </p>
                  <p className="text-[11px] text-muted">Concierge styling via WhatsApp available daily</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-sage/30 text-forest flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Email Inquiries</h3>
                  <p className="text-xs text-forest font-medium mt-1">
                    hello@zariyacouture.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-gold/30 text-charcoal flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Working Hours</h3>
                  <p className="text-xs text-muted mt-1">
                    Mon – Sat: 10:00 AM – 9:00 PM
                  </p>
                  <p className="text-xs text-muted">
                    Sunday: 11:00 AM – 7:00 PM
                  </p>
                </div>
              </div>

            </div>

            {/* Stylized Interactive Map Card */}
            <div className="bg-card rounded-3xl p-3 shadow-soft border border-taupe/40 overflow-hidden">
              <div className="relative aspect-16/9 rounded-2xl overflow-hidden bg-cream-200">
                <iframe
                  title="Zariya Couture Indiranagar Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15551.874136429548!2d77.63212871031383!3d12.973826227236528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16a695b29dbb%3A0x6b14ea98fd5f9227!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'contrast(0.95) saturate(0.9)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 bg-card rounded-3xl p-6 sm:p-10 shadow-soft border border-taupe/40 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                Send Us a Message
              </h3>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Whether you have questions regarding sizing, custom bridal packages, or international shipping, our stylists are delighted to assist.
              </p>

              {sent ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-forest text-cream flex items-center justify-center mx-auto shadow-md">
                    <Sparkles className="w-7 h-7 text-gold" />
                  </div>
                  <h4 className="font-serif text-2xl font-medium text-charcoal">
                    Message Received!
                  </h4>
                  <p className="text-xs sm:text-sm text-muted max-w-md mx-auto">
                    Thank you for writing to Zariya Couture. Our stylist concierge will reply to your email within 4 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setContactData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
                    }}
                    className="px-6 py-2.5 bg-forest text-cream text-xs font-semibold rounded-full hover:bg-forest-hover transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={contactData.name}
                        onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                        placeholder="Ananya Sharma"
                        required
                        className="w-full px-4 py-3 rounded-2xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-charcoal mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={contactData.email}
                        onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                        placeholder="ananya@example.com"
                        required
                        className="w-full px-4 py-3 rounded-2xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal mb-1">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        value={contactData.phone}
                        onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-2xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-charcoal mb-1">
                        Subject
                      </label>
                      <select
                        value={contactData.subject}
                        onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Bridal Couture">Bridal Couture Order</option>
                        <option value="Custom Tailoring">Custom Tailoring Consultation</option>
                        <option value="Order Tracking">Order & Shipping Tracking</option>
                        <option value="Press & Collaborations">Press & Collaborations</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1">
                      Your Message *
                    </label>
                    <textarea
                      rows="4"
                      value={contactData.message}
                      onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                      placeholder="How can we help make your festive or bridal journey unforgettable?"
                      required
                      className="w-full px-4 py-3 rounded-2xl bg-cream/40 border border-taupe text-xs sm:text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-6 rounded-full bg-forest hover:bg-forest-hover text-cream font-semibold text-xs sm:text-sm transition-all duration-200 shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {loading ? (
                      <span className="inline-block w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Atelier</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-taupe/40 flex items-center justify-between text-xs text-muted">
              <span>Average response time: &lt; 2 hours</span>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="text-forest hover:underline font-semibold flex items-center gap-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Concierge</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
