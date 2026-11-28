# Zariya Couture — Luxury Ethnic & Festive Wear

> **"Live Beautifully. Dress Effortlessly."**  
> Founded in 2012 by designer Meera Raghavan, Zariya Couture blends traditional Indian craftsmanship with contemporary silhouettes. Every piece is hand-finished and can be custom-tailored to your exact measurements.

---

## 🎨 Design Direction & Strict Color Palette

The landing page follows a warm, soft, airy, and minimal aesthetic inspired by luxury editorial fashion lookbooks.

| Color | Hex Code | Usage |
| :--- | :--- | :--- |
| **Page Background** | `#F8F4EF` | Warm cream / off-white base |
| **Card Surface** | `#FFFCF9` | Soft white cards with subtle drop shadows |
| **Primary Dark** | `#1F4A3F` | Deep forest green for primary CTA buttons, offer banner & footer |
| **Accent Rose** | `#E3AEAE` | Dusty blush pink for hero arch, discount badge, newsletter band & scroll progress |
| **Sage Green** | `#A3B59A` | Soft icon backgrounds, connecting timeline lines, fabric tones |
| **Olive Leaf** | `#6B7B4F` | Handcrafted SVG botanical leaf illustrations |
| **Warm Beige / Taupe**| `#E6DDD2` | Background curves, borders, dividers |
| **Soft Gold** | `#E8C77A` | Star ratings, trust badge highlights, discount highlights |
| **Headings Text** | `#2B2B2B` | Charcoal editorial serif (`Cormorant Garamond` / `Playfair Display`) |
| **Body & UI Text** | `#6F6A65` | Clean muted sans-serif (`Plus Jakarta Sans` / `Inter`) |

---

## 📂 Project Architecture

```
web bot/
├── package.json               # Root monorepo scripts (dev, build, start)
├── README.md                  # Comprehensive documentation & deployment guide
├── client/                    # Frontend (React 18 + Vite + Tailwind CSS)
│   ├── public/
│   │   ├── robots.txt         # SEO crawlers configuration
│   │   └── sitemap.xml        # Search engine sitemap
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx            # Transparent-to-glass blurred navbar with drawer
│   │   │   ├── Hero.jsx              # Rose arch, model, botanical leaves & floating product card
│   │   │   ├── CategorySection.jsx   # White rounded container with 5 circular category cards
│   │   │   ├── OfferBanner.jsx       # Forest-green banner, 40% badge, countdown, copy coupon
│   │   │   ├── NewArrivals.jsx       # Filter tabs, 5 product cards, hover quick-view
│   │   │   ├── NewsletterBand.jsx    # Dusty rose band, envelope tile, code WELCOME10
│   │   │   ├── TrustStrip.jsx        # 4 trust pillars separated by thin vertical dividers
│   │   │   ├── AboutSection.jsx      # Founder Meera story, arched portrait, stat counters
│   │   │   ├── TailoringProcess.jsx  # 4-step interactive timeline with sage connecting line
│   │   │   ├── LookbookGallery.jsx   # Editorial masonry grid, lightbox modal & Instagram feed
│   │   │   ├── Testimonials.jsx      # Carousel with user photos, verified tags & gold stars
│   │   │   ├── AppointmentSection.jsx# Bespoke appointment booking form (validated)
│   │   │   ├── FaqSection.jsx        # Accordion for shipping, returns, alterations, sizing
│   │   │   ├── ContactSection.jsx    # Form, Google Map embed, atelier location & hours
│   │   │   ├── Footer.jsx            # Deep forest green, links, social icons & back-to-top
│   │   │   ├── BotanicalSVGs.jsx     # Sprigs, olive leaf clusters, brand emblem & social SVGs
│   │   │   ├── CartDrawer.jsx        # Slide-out shopping bag, qty stepper, free shipping meter
│   │   │   ├── WishlistDrawer.jsx    # Saved pieces slide-out with 1-click Move to Bag
│   │   │   ├── QuickViewModal.jsx    # Product details, color swatches, sizes, specifications
│   │   │   ├── SearchModal.jsx       # Real-time search by keyword, category, and fabric
│   │   │   ├── PromoPopup.jsx        # First-visit welcome discount modal (code WELCOME10)
│   │   │   └── FloatingActions.jsx   # WhatsApp concierge button, top scroll progress & toasts
│   │   ├── context/
│   │   │   └── ShopContext.jsx       # Cart & Wishlist state with LocalStorage persistence
│   │   ├── data/
│   │   │   ├── products.js           # Catalog of handcrafted sarees, kurtis, lehengas & gowns
│   │   │   └── testimonials.js       # Testimonials, FAQs, lookbook items & Instagram feed
│   │   ├── App.jsx                   # Orchestration of all 15 page sections in exact sequence
│   │   ├── main.jsx                  # React DOM entry point
│   │   └── index.css                 # Tailwind directives, custom scrollbars & glassmorphism
│   ├── index.html                    # SEO meta tags, Google Fonts, JSON-LD Schema
│   ├── tailwind.config.js            # Custom color palette, fonts & animations
│   ├── postcss.config.js             # PostCSS Tailwind plugins
│   └── vite.config.js                # Vite build & proxy settings
│
└── server/                    # Backend API (Node.js + Express.js)
    ├── config/
    │   ├── db.js              # Mongoose connection with automatic in-memory fallback
    │   └── email.js           # Nodemailer transport (SMTP with preview fallback)
    ├── models/
    │   ├── Appointment.js     # Mongoose Schema for consultation bookings
    │   ├── Contact.js         # Mongoose Schema for contact form submissions
    │   ├── Subscriber.js      # Mongoose Schema for newsletter subscriptions
    │   └── Product.js         # Mongoose Schema for catalog products
    ├── routes/
    │   └── api.js             # Endpoints for appointments, contact, newsletter & catalog
    ├── server.js              # Express app entry point with Helmet, CORS, Rate-Limiting
    ├── .env                   # Local environment variables
    └── .env.example           # Environment template
```

---

## ⚡ Quick Start & Run Commands

### 1. Install Dependencies
Run from the root directory:
```bash
npm run install:all
```
*(Or install in each directory individually)*:
```bash
cd client && npm install
cd ../server && npm install
```

### 2. Development Mode
To start both servers in separate terminal windows:

**Terminal 1 (Backend API):**
```bash
npm run server
# Runs on http://localhost:5000 (Health Check: http://localhost:5000/api/health)
```

**Terminal 2 (Frontend Client):**
```bash
npm run client
# Runs on http://localhost:3000 (with hot reloading and proxy to :5000)
```

### 3. Production Build
```bash
npm run build
```
Generates an optimized production build in `client/dist/`.

---

## 🔌 Backend API Documentation

All endpoints include request validation, input sanitization, error handling, and rate limiting:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status check |
| `GET` | `/api/products` | Retrieve products (supports `?category=sarees`, `?search=silk`, `?limit=5`) |
| `POST` | `/api/appointments` | Book atelier consultation (Bridal, Custom Stitching, Virtual, Alterations) |
| `POST` | `/api/contact` | Send concierge message to the Indiranagar atelier team |
| `POST` | `/api/newsletter` | Join the Zariya Circle, receive promo code `WELCOME10` + welcome email |

### Sample Appointment Payload (`POST /api/appointments`)
```json
{
  "name": "Ananya Sharma",
  "phone": "+91 98765 43210",
  "email": "ananya@example.com",
  "service": "Bridal Consultation",
  "date": "2026-12-15",
  "time": "11:30 AM",
  "consultationType": "In-Person (Indiranagar Flagship)",
  "notes": "Looking for raw silk bridal lehenga in blush rose gold with pure zardozi work."
}
```

---

## 🔑 Environment Variables (`server/.env`)

```ini
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# MongoDB (Optional: robust in-memory fallback activates automatically when omitted)
MONGODB_URI=mongodb://localhost:27017/zariya_couture

# Nodemailer / SMTP (Optional: simulated console logger activates when omitted)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=hello@zariyacouture.com
SMTP_PASS=your_google_app_password
ADMIN_EMAIL=concierge@zariyacouture.com
```

---

## 🚀 Deployment Guide

### Frontend Deployment (Vercel / Netlify)
1. Link your Git repository to **Vercel** or **Netlify**.
2. Set **Root Directory** to `client`.
3. Set **Build Command** to `npm run build`.
4. Set **Output Directory** to `dist`.
5. Set Environment Variable: `VITE_API_URL` pointing to your deployed backend URL.

### Backend Deployment (Render / Railway)
1. Link your Git repository to **Render** or **Railway**.
2. Set **Root Directory** to `server`.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `node server.js`.
5. Add your environment variables: `PORT`, `NODE_ENV=production`, `MONGODB_URI`, `CLIENT_URL`.

### Database (MongoDB Atlas)
1. Create a free M0 cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist IP `0.0.0.0/0` (allow access from anywhere).
3. Copy your connection string into `MONGODB_URI`.

---

## 🛠️ How to Customize

1. **Brand Colors**: Update hex values in `client/tailwind.config.js` under `theme.extend.colors`.
2. **Products & Catalog**: Modify or add products in `client/src/data/products.js`.
3. **Store Information & Location**: Update the address, phone, and hours in `client/src/components/ContactSection.jsx` and `client/src/components/Footer.jsx`.
4. **Promo Codes**: Change the discount code or percentages in `client/src/components/OfferBanner.jsx` (`ZARIYA40`) and `client/src/components/PromoPopup.jsx` (`WELCOME10`).
