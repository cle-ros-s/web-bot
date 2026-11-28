import express from 'express';
import mongoose from 'mongoose';
import { body, validationResult } from 'express-validator';
import { Appointment } from '../models/Appointment.js';
import { Contact } from '../models/Contact.js';
import { Subscriber } from '../models/Subscriber.js';
import { Product } from '../models/Product.js';
import { createEmailTransporter } from '../config/email.js';

const router = express.Router();
const transporter = createEmailTransporter();

// In-Memory Fallback Stores
const memoryAppointments = [];
const memoryContacts = [];
const memorySubscribers = new Set();

const initialProducts = [
  {
    id: 'prod-1',
    name: 'Kanjivaram Silk Saree',
    category: 'sarees',
    price: 12499,
    originalPrice: 16999,
    discount: '26% OFF',
    rating: 4.9,
    reviewCount: 48,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Forest Green', hex: '#1F4A3F' },
      { name: 'Dusty Rose', hex: '#E3AEAE' },
      { name: 'Antique Gold', hex: '#E8C77A' }
    ],
    sizes: ['Free Size (Includes 0.8m Blouse Piece)'],
    badge: 'Bestseller',
    description: 'Pure handwoven mulberry silk with intricate zari temple border and opulent pallu. Includes matching unstitched blouse fabric.',
    fabric: 'Pure Mulberry Silk with Gold Zari',
    care: 'Dry clean only. Store wrapped in pure muslin fabric.',
    inStock: true
  },
  {
    id: 'prod-2',
    name: 'Embroidered Anarkali Kurti',
    category: 'kurtis',
    price: 3299,
    originalPrice: 4999,
    discount: '34% OFF',
    rating: 4.8,
    reviewCount: 36,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Sage Green', hex: '#A3B59A' },
      { name: 'Warm Cream', hex: '#F8F4EF' },
      { name: 'Blush Rose', hex: '#E3AEAE' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    badge: 'Trending',
    description: 'Flared floor-length Anarkali kurti crafted in soft Chanderi silk with delicate thread embroidery, hand-sewn moti beads and churidar sleeves.',
    fabric: 'Chanderi Silk with Cotton Voile Lining',
    care: 'Gentle dry clean or delicate hand wash.',
    inStock: true
  },
  {
    id: 'prod-3',
    name: 'Satin Evening Gown',
    category: 'lehengas-gowns',
    price: 7999,
    originalPrice: 11999,
    discount: '33% OFF',
    rating: 5.0,
    reviewCount: 29,
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Dusty Rose', hex: '#E3AEAE' },
      { name: 'Deep Emerald', hex: '#1F4A3F' },
      { name: 'Champagne Taupe', hex: '#E6DDD2' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Exclusive',
    description: 'Draped architectural satin silhouette featuring a cowl neckline, subtle corset boning, and delicate waist gathers for effortless drape.',
    fabric: 'Heavy Crepe Satin',
    care: 'Specialist dry clean only.',
    inStock: true
  },
  {
    id: 'prod-4',
    name: 'Chanderi Dupatta Set',
    category: 'indo-western',
    price: 2499,
    originalPrice: 3499,
    discount: '28% OFF',
    rating: 4.7,
    reviewCount: 52,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Olive Green', hex: '#6B7B4F' },
      { name: 'Taupe Cream', hex: '#E6DDD2' },
      { name: 'Rose Petal', hex: '#E3AEAE' }
    ],
    sizes: ['2.5m Standard'],
    badge: 'New',
    description: 'Feather-light Chanderi dupatta with woven golden floral booties, scalloped border with zardozi hem, and silk tassels.',
    fabric: 'Pure Chanderi Silk Cotton',
    care: 'Dry clean recommended.',
    inStock: true
  },
  {
    id: 'prod-5',
    name: 'Floral Chiffon Tiered Dress',
    category: 'dresses',
    price: 4599,
    originalPrice: 6299,
    discount: '27% OFF',
    rating: 4.9,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
    colors: [
      { name: 'Dusty Rose', hex: '#E3AEAE' },
      { name: 'Sage Green', hex: '#A3B59A' },
      { name: 'Warm Cream', hex: '#F8F4EF' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Popular',
    description: 'Breezy multi-tiered chiffon dress adorned with delicate botanical florals, sheer bishop sleeves, and an adjustable fabric tie waist.',
    fabric: '100% Pure Silk Chiffon with Soft Modal Lining',
    care: 'Gentle hand wash or delicate dry clean.',
    inStock: true
  }
];

// 1. GET /api/health
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    brand: 'Zariya Couture',
    timestamp: new Date().toISOString()
  });
});

// 2. GET /api/products
router.get('/products', async (req, res) => {
  try {
    const { category, search, limit } = req.query;
    let list = initialProducts;

    // Use MongoDB if connected, otherwise immediate in-memory
    if (mongoose.connection.readyState === 1) {
      try {
        const dbProducts = await Product.find({ inStock: true });
        if (dbProducts && dbProducts.length > 0) {
          list = dbProducts;
        }
      } catch (e) {
        // Fallback to initialProducts
      }
    }

    if (category && category !== 'all') {
      list = list.filter(p => p.category === category);
    }

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.fabric?.toLowerCase().includes(q)
      );
    }

    if (limit) {
      list = list.slice(0, Number(limit));
    }

    res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. POST /api/appointments
router.post(
  '/appointments',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('service').notEmpty().withMessage('Service selection is required'),
    body('date').notEmpty().withMessage('Appointment date is required'),
    body('time').notEmpty().withMessage('Appointment time slot is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { name, phone, email, service, date, time, consultationType, notes } = req.body;

      const appointmentData = {
        name,
        phone,
        email,
        service,
        date,
        time,
        consultationType: consultationType || 'In-Person (Indiranagar Flagship)',
        notes: notes || '',
        createdAt: new Date()
      };

      // Save to MongoDB if connected, else in-memory
      if (mongoose.connection.readyState === 1) {
        try {
          const appointmentDoc = new Appointment(appointmentData);
          await appointmentDoc.save();
        } catch (dbErr) {
          memoryAppointments.push(appointmentData);
        }
      } else {
        memoryAppointments.push(appointmentData);
      }

      // Send Confirmation Email
      try {
        await transporter.sendMail({
          from: `"Zariya Couture Atelier" <hello@zariyacouture.com>`,
          to: email,
          subject: `Your Atelier Consultation Confirmation - ${service}`,
          text: `Dear ${name},\n\nWe look forward to hosting you for your ${service} on ${date} at ${time}.\n\nLocation: 24, Rosewood Avenue, Indiranagar, Bengaluru (or via video call if requested).\nPhone: +91 98765 43210\n\nWarm regards,\nMeera Raghavan & The Zariya Couture Team`,
          html: `
            <div style="font-family: serif; color: #2B2B2B; max-width: 600px; margin: 0 auto; padding: 24px; background: #F8F4EF; border-radius: 16px;">
              <h2 style="color: #1F4A3F; margin-bottom: 8px;">ZARIYA COUTURE</h2>
              <p style="font-style: italic; color: #6F6A65;">Live Beautifully. Dress Effortlessly.</p>
              <hr style="border: none; border-top: 1px solid #E6DDD2; margin: 16px 0;" />
              <p>Dear <strong>${name}</strong>,</p>
              <p>We are delighted to confirm your private atelier styling appointment:</p>
              <div style="background: #FFFCF9; padding: 16px; border-radius: 12px; margin: 16px 0; border: 1px solid #E6DDD2;">
                <p><strong>Service:</strong> ${service}</p>
                <p><strong>Date & Time:</strong> ${date} at ${time}</p>
                <p><strong>Mode:</strong> ${consultationType}</p>
                ${notes ? `<p><strong>Notes:</strong> ${notes}</p>` : ''}
              </div>
              <p style="font-size: 13px; color: #6F6A65;">
                Flagship Boutique: 24, Rosewood Avenue, Indiranagar, Bengaluru, Karnataka 560038<br />
                Concierge Phone / WhatsApp: +91 98765 43210
              </p>
            </div>
          `
        });
      } catch (mailErr) {
        console.warn('[Email Warning]', mailErr.message);
      }

      res.status(201).json({
        success: true,
        message: 'Appointment scheduled successfully',
        data: appointmentData
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
);

// 4. POST /api/contact
router.post(
  '/contact',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { name, email, phone, subject, message } = req.body;
      const contactEntry = { name, email, phone: phone || '', subject: subject || 'General Inquiry', message, createdAt: new Date() };

      // Save to DB or in-memory
      if (mongoose.connection.readyState === 1) {
        try {
          const contactDoc = new Contact(contactEntry);
          await contactDoc.save();
        } catch (dbErr) {
          memoryContacts.push(contactEntry);
        }
      } else {
        memoryContacts.push(contactEntry);
      }

      // Send Acknowledgement Email
      try {
        await transporter.sendMail({
          from: `"Zariya Couture Concierge" <hello@zariyacouture.com>`,
          to: email,
          subject: `Thank you for contacting Zariya Couture`,
          text: `Dear ${name},\n\nWe have received your message regarding "${subject}". Our stylist concierge will review your inquiry and reply within 4 business hours.\n\nWarm regards,\nZariya Couture Atelier`,
        });
      } catch (mailErr) {
        console.warn('[Email Warning]', mailErr.message);
      }

      res.status(200).json({
        success: true,
        message: 'Message received by Zariya Couture concierge'
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
);

// 5. POST /api/newsletter
router.post(
  '/newsletter',
  [body('email').isEmail().normalizeEmail().withMessage('Valid email required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { email } = req.body;
      const discountCode = 'WELCOME10';

      if (mongoose.connection.readyState === 1) {
        try {
          await Subscriber.findOneAndUpdate(
            { email },
            { email, discountCode, isActive: true },
            { upsert: true, new: true }
          );
        } catch (dbErr) {
          memorySubscribers.add(email);
        }
      } else {
        memorySubscribers.add(email);
      }

      // Send Welcome Email
      try {
        await transporter.sendMail({
          from: `"Zariya Couture" <hello@zariyacouture.com>`,
          to: email,
          subject: `Welcome to the Zariya Circle - Here is your 10% code`,
          text: `Welcome to the Zariya Circle!\n\nAs our welcome gift, please enjoy 10% off your first order using code: WELCOME10 at checkout.\n\nExplore our latest silk sarees, lehengas, and contemporary silhouettes.\n\nWarm regards,\nZariya Couture`,
        });
      } catch (mailErr) {
        console.warn('[Email Warning]', mailErr.message);
      }

      res.status(200).json({
        success: true,
        message: 'Successfully subscribed to the Zariya Circle',
        code: discountCode
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
);

export default router;
