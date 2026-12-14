# Hosteler's Bite — Complete Project Architecture & Documentation

> **Tagline:** *Healthy Bites, Happy Lives! 🌿*  
> **Official Contact:** `+91 91466 62772` | **Email:** `hostellersbite@gmail.com`

---

## 1. Project Overview

**Hosteler's Bite** is a mobile-first, Ayurveda-inspired D2C e-commerce web application built for students living in hostels, exam aspirants, and families seeking clean, doctor-formulated Indian snacks.

### Founding BAMS Doctor Team
- **Founder — Dr. Ruchita R. Harde (BAMS)**  
  Ayurvedic educator who has taught more than **10,000 students**. Closely understands hostel food struggles and started Hosteler's Bite so students never have to compromise on health while living away from home.
- **Co-Founder — Dr. Akash M. G. Kshirsagar (BAMS)**  
  Ayurvedic graduate focused on the connection between Ayurveda, nutrition, herbal ingredients, and everyday diets.  
  *Mission:* Making India's students healthier, one meal at a time.  
  *Philosophy:* Taste + Health = Better Living.
- **Co-Founder — Dr. Krushna K. S. More (BAMS)**  
  Ayurvedic professional focused on nutrition, herbal ingredients, and preventive health for modern student lifestyles.  
  *Mission:* To inspire healthier student lifestyles through nutritious, delicious, and Ayurveda-inspired food.  
  *Philosophy:* Traditional Wisdom + Modern Nutrition = Healthy Living.

---

## 2. High-Level System Architecture

```mermaid
flowchart TB
    User["User / Student / Parent Browser (Mobile & Desktop)"]
    Router["React Router v7 (src/App.tsx)"]
    Store["Global StoreContext (src/context/StoreContext.tsx)"]
    LocalAssets["Local Static Assets (public/images/*)"]
    LocalStorage["Browser localStorage (Cart + Demo Orders + Custom Products)"]
    FirebaseAuth["Firebase Authentication (Email/Password + Google)"]
    Firestore["Cloud Firestore (products, articles, orders, enquiries)"]
    WhatsApp["WhatsApp Care Desk (wa.me/919146662772)"]

    User --> Router
    Router --> Store
    Router --> LocalAssets
    Store --> LocalStorage
    Store --> FirebaseAuth
    Store --> Firestore
    Router --> WhatsApp
```

---

## 3. Tech Stack — What We Use For What

| Layer | Technology / File | Purpose |
| :--- | :--- | :--- |
| **UI Library** | **React 19** (`react`, `react-dom`) | Component-based, mobile-first user interface rendering. |
| **Build Tool & Dev Server** | **Vite 6** (`vite.config.ts`) | Fast local development server (`npm run dev`), production bundling, and `@/` path alias resolution. |
| **Language** | **TypeScript 5.8** (`tsconfig.json`, `src/types/index.ts`) | Strong typing for Products, Nutritional tables, Articles, Orders, and Enquiries. |
| **Routing** | **React Router v7** (`react-router-dom` in `src/App.tsx`) | Client-side navigation across all storefront, account, blog, checkout, and admin routes. |
| **Styling & Design** | **Tailwind CSS v4** (`@tailwindcss/vite`, `src/index.css`) | Responsive utility styling with warm ivory (`#faf7f2`), botanical forest green (`#1e4631`), terracotta (`#b86b35`), and `Cormorant Garamond` + `Plus Jakarta Sans` fonts (`index.html`). |
| **Icons** | **Lucide React** (`lucide-react`) | UI icons for navigation, cart controls, nutrition badges, and shipment tracking. |
| **State Management** | **React Context API** (`src/context/StoreContext.tsx`) | Manages shopping cart, promo coupons (`HOSTEL15`, `BAMS10`), delivery fee calculation, orders, auth user state, and toast alerts. |
| **Backend & Database** | **Firebase Only** (`firebase` v11 — `src/lib/firebase.ts`, `src/services/firebaseStore.ts`) | **Firebase Auth** (Email/Password + Google sign-in) and **Cloud Firestore** (`products`, `articles`, `orders`, `enquiries`), with automatic local fallback when `.env` keys are not yet configured. |
| **Database Security** | **Firestore Rules** (`firestore.rules`) | Read/write access rules for catalog, blogs, orders, and customer enquiries. |
| **Images & Branding** | **Local Assets** (`public/images/`) | Stores official brand logos (`logo.jpg`, `logo-3d.jpg`), founder portraits, and product/editorial images locally without requiring Firebase Storage. |
| **PWA Support** | **Web App Manifest** (`public/manifest.json`) | Allows mobile users to install the site to their home screen like an app. |

---

## 4. Folder & File Structure

```text
freelancing/
├── index.html                      # Root HTML, favicon (/images/logo.jpg), Google Fonts, manifest link
├── package.json                    # Project scripts & dependencies (React, Vite, Firebase, Tailwind)
├── .env.example                    # Template for VITE_FIREBASE_* environment variables
├── firestore.rules                 # Cloud Firestore security rules
├── vite.config.ts                  # Vite + React + Tailwind v4 + "@" alias config
├── tsconfig.json                   # TypeScript configuration
├── public/
│   ├── manifest.json               # PWA metadata & app icon
│   └── images/                     # Local images (logo.jpg, logo-3d.jpg, founders, products, herbs)
└── src/
    ├── main.tsx                    # React DOM entry point
    ├── App.tsx                     # BrowserRouter, Routes, ScrollToTop, persistent layout shell
    ├── index.css                   # Tailwind CSS v4 import + brand color/font tokens
    ├── vite-env.d.ts               # Vite TypeScript client types
    ├── types/index.ts              # Interfaces: Product, BlogArticle, Order, Enquiry
    ├── lib/firebase.ts             # Safe Firebase App, Auth & Firestore initializer
    ├── services/firebaseStore.ts   # Firestore CRUD + 1-click catalog seeder + local image gallery
    ├── context/StoreContext.tsx    # Cart, coupons, auth session, orders & product state
    ├── data/
    │   ├── products.ts             # Default product & combo catalog with nutrition tables
    │   ├── articles.ts             # BAMS founder-authored Ayurveda & Nutrition Hub blogs
    │   └── orders.ts               # Sample order history for account tracking preview
    ├── components/
    │   ├── Navbar.tsx              # Promo bar, official logo, nav links, mobile drawer, cart badge
    │   ├── MobileBottomNav.tsx     # App-style sticky bottom navigation bar on mobile
    │   ├── CartDrawer.tsx          # Slide-over cart with ₹499 free-shipping progress bar
    │   ├── ProductCard.tsx         # Product card with Dosha badge, discount & quick Add button
    │   ├── Footer.tsx              # 3D logo, links, +91 91466 62772 & hostellersbite@gmail.com
    │   ├── ToastBanner.tsx         # Action feedback banner
    │   └── WhatsAppFloat.tsx       # Floating WhatsApp support button (wa.me/919146662772)
    └── pages/
        ├── HomePage.tsx            # Brand intro, offers, featured snacks, goals, 3 founders, Hub
        ├── AboutPage.tsx           # Full bios of Dr. Ruchita, Dr. Akash & Dr. Krushna + philosophy
        ├── ShopPage.tsx            # Categories, combo packs, goal filters, search & price sorting
        ├── ProductDetailsPage.tsx  # Pack selector, ingredients, nutrition table, benefits, serving tips
        ├── AyurvedaHubPage.tsx     # Educational blog listing + topic filter
        ├── ArticleDetailPage.tsx   # Article reader + key takeaways + linked snack cards
        ├── CartPage.tsx            # Cart review + coupon validator (HOSTEL15 / BAMS10)
        ├── CheckoutPage.tsx        # Hostel/home address, PIN-code COD check, UPI/Card modal & COD
        ├── AccountPage.tsx         # Firebase Auth login/signup/Google, 5-step tracking & Reorder
        ├── ContactPage.tsx         # WhatsApp support desk + Firestore enquiry form
        └── AdminPage.tsx           # Seed Firestore, add products with local images, update order status
```

---

## 5. Storefront Routes & User Flows

1. **Home Page (`/`)** — Brand introduction, tagline (*Healthy Bites, Happy Lives! 🌿*), student offer strip (`HOSTEL15`), featured products, wellness goal quick-links, 3-Founder showcase, healthy combos spotlight, Ayurveda Hub preview, and testimonials.
2. **About Us (`/about`)** — Detailed stories, missions, and philosophies of **Dr. Ruchita R. Harde**, **Dr. Akash M. G. Kshirsagar**, and **Dr. Krushna K. S. More**, plus the 4 Hosteler's Bite food philosophy pillars.
3. **Shop (`/shop`)** — All products, category tabs (*Healthy Combo Packs*, *Makhana & Puffs*, *Energy Laddoos*, *Millet & Seed Mixes*, *Herbal Infusions*), wellness goal filters (*Exam Focus*, *Late-Night Craving*, *Gut & Digestion*, *Immunity & Strength*), search bar, and price sorting.
4. **Product Details (`/shop/:slug`)** — Pack-size selector, price & discount display, BAMS Doctor's Clinical Note, Ayurvedic ingredients & roles, full **Nutritional Information** table (Per Serving & Per 100g), health benefits, serving suggestions, and related products.
5. **Ayurveda & Nutrition Hub (`/ayurveda-hub` & `/ayurveda-hub/:slug`)** — Educational blogs authored by the BAMS founders, category filters, doctor key takeaways, and recommended snacks linked directly to product pages.
6. **Cart & Checkout (`/cart` & `/checkout`)** — Slide-over cart drawer + full cart page, free delivery progress bar (free above ₹499, else ₹49), promo codes (`HOSTEL15` for 15% off, `BAMS10` for 10% off), hostel/PG address form, 6-digit PIN-code COD availability checker, Online Payment (UPI/Card/NetBanking modal) & Cash on Delivery (COD).
7. **My Account (`/account`)** — Firebase Email/Password & Google Sign-In, order history, payment status, 5-step live shipment tracking (*Confirmed → Quality Checked → Dispatched → Out for Delivery → Delivered*), saved addresses, and one-click **Reorder**.
8. **Contact Us (`/contact`)** — Direct WhatsApp chat launcher (`+91 91466 62772`), customer & bulk hostel enquiry form saved to Firestore `enquiries`, and support hours/email (`hostellersbite@gmail.com`).
9. **Store & Firebase Admin (`/admin`)** — One-click Firestore catalog seeding, add new products using local images or PC file preview, and live order status updates.

---

## 6. End-to-End Data & Firebase Flow

1. **Catalog Loading:** `StoreContext` calls `fetchProductsFromStore()` and `fetchArticlesFromStore()`. If Firebase `.env` is configured and Firestore has documents, it serves live Firestore data; otherwise it seamlessly uses `src/data/products.ts` and `src/data/articles.ts`.
2. **Cart & Coupons:** Cart items persist in `localStorage` (`hostelers_bite_cart_v1`). Coupons `HOSTEL15` (15% off) and `BAMS10` (10% off) compute discounts dynamically.
3. **Order Placement:** Submitting `/checkout` generates an order (`HB-2026-XXXX`), saves it to `localStorage` (`hostelers_bite_orders_v1`), and writes it to the Firestore `orders` collection via `createOrderInStore()`.
4. **Order Tracking & Admin Updates:** Orders appear immediately in `/account` with live status tracking. Changing an order's status in `/admin` calls `updateOrderStatusInStore()` to update Firestore and UI state.
5. **Enquiries:** Submitting `/contact` writes the customer message to the Firestore `enquiries` collection via `submitEnquiryToStore()`.

---

## 7. Local Setup & Firebase Deployment Guide

### Run Locally
```powershell
cd "e:\my personal projects\freelancing"
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### Build & Preview Production Bundle
```powershell
npm run build
npm run preview
```

### Connect Live Firebase Backend
1. Create a project in **Firebase Console**.
2. Enable **Authentication** → Sign-in methods: **Email/Password** and **Google**.
3. Create **Cloud Firestore** database and deploy the rules from `firestore.rules`.
4. Copy `.env.example` to `.env` and fill in your Firebase Web App keys:
   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
5. Restart `npm run dev`, visit `/admin`, and click **Seed Firestore Catalog** to populate `products` and `articles` in Firestore.

### Deploy to Production
- **Vercel / Netlify / Firebase Hosting:** Run `npm run build` and deploy the generated `dist/` folder (remember to add the `VITE_FIREBASE_*` variables in your hosting provider's environment settings and add your deployed domain to Firebase Auth's **Authorized Domains**).
- **Real Payment Upgrade (Next Phase):** Replace the demo gateway modal in `src/pages/CheckoutPage.tsx` with **Razorpay** or **Cashfree** Checkout SDK + a Cloud Function / webhook to verify payment signatures.
