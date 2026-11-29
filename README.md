# 🚀 SmartRise Studio — Portfolio & Digital Growth Platform

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database_%26_Auth-3ECF8E?logo=supabase)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red)](#)

> **"Helping Businesses Grow Online"** • **"Create • Grow • Succeed."**

A modern, high-converting digital agency portfolio website engineered for **SmartRise Studio**. Designed to showcase top-tier Graphic Design, high-retention Video Editing / Reels, and modern high-converting Websites while seamlessly converting visitors into direct WhatsApp inquiries.

---

## 🌟 Key Highlights & Features

### 1. 🖼️ Full-Bleed 3K Hero Banner Slider
* **True 3K Master Banners (`3168 x 1344`):** Engineered with dynamic aspect-ratio scaling (`aspect-[3168/1344]`) to preserve crystal-clear typography across ultra-wide monitors, laptops, tablets, and phones without clipping.
* **Rotational Showcase:** 4 master banners for Graphic Design, Video Editing, Website Development, and All-in-One Digital Growth.
* **Interactive Hotspots:** Clickable "View Projects" hot zones that guide visitors directly to relevant work samples.

### 2. 🎡 3D Cover-Flow "Featured Works" Showcase
* **Interactive Multi-Format Gallery:** Inspired by modern 3D coverflow carousels.
* **Cross-Discipline Samples:**
  * 🎨 **Graphic Design:** Ad creatives and visual campaign banners.
  * 🎬 **Video Editing:** Cinematic video reel preview with centered play button.
  * 💻 **Web Mockup:** Clean device mockups demonstrating responsive websites.
* **Navigation:** Auto-slides every 4 seconds, supporting direct slide click and previous/next arrows.
* **Call to Action:** Direct button linking to the full `/our-works` portfolio.

### 3. ⚡ Cyber-Tech Growth Process Diagram
* **"From Idea to Measurable Growth":** A dark-mode cybernetic interactive workflow map.
* **4 Core Execution Stages:**
  1. *Understanding Goals & Brand Discovery*
  2. *Market Research & Strategy Blueprint*
  3. *Content Creation & High-Speed Asset Production*
  4. *Campaign Launch, Monitoring & Continuous ROI Optimization*
* Central glowing neon core hub connecting all operational stages.

### 4. 🎯 Minimalist High-Conversion CTA & Free Audit Form
* **Monumental Typography:** Left side features huge, bold black typography:
  ```
  Create,
  Grow,
  Succeed.
  ```
  with our signature electric blue brand dot.
* **Glowing Brand-Blue Form:** Right side features a compact, glowing brand-blue card with electric royal blue gradient and ambient glow.
* **Frictionless Lead Funnel:** Only 3 essential fields (Name, Email, Message) — instantly compiles a structured inquiry and opens directly in WhatsApp.

### 5. 🗂️ Minimal Floating Card Footer (Graphy Style)
* Floating rounded card shape container (`rounded-[32px] sm:rounded-[36px] bg-white border border-stone-200/90 shadow-sm`).
* Brand logo, mission bio, social media row (Facebook, WhatsApp, Instagram, LinkedIn, X/Twitter).
* Clean 3-column navigation (Services, Explore, Connect) and copyright bar.

### 6. 📱 Filterable Portfolio & Interactive Lightbox Modal (`/our-works`)
* Instant category filtering: `All`, `Graphic Design`, `Video Editing`, `Web Development`.
* Fullscreen interactive modal with image zoom, responsive 16:9 embedded video player, and live website demo launcher.

### 7. 🔒 Full Admin Management Dashboard (`/admin`)
* Manage portfolio items without code changes.
* Add, edit, or delete projects with live image preview and category tagging.
* Dual-mode authentication: Supabase PostgreSQL authentication or built-in Local Demo Passcode (`smartrise2026`) with browser LocalStorage fallback.

---

## 🛠️ Tech Stack & Architecture

* **Framework:** [Next.js 14 (App Router)](https://nextjs.org/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Database & Storage:** [Supabase](https://supabase.com/) (PostgreSQL)
* **Offline / Demo Persistence:** HTML5 LocalStorage fallback
* **Package Manager:** `npm`

---

## 📁 Project Structure

```
Portfolio/
├── public/
│   ├── banners/              # High-resolution 3K hero banners (3168x1344)
│   ├── images/               # Agency logo and brand assets
│   └── portfolio/            # Work samples and icons
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout, fonts, meta tags
│   │   ├── page.tsx          # Homepage with all core visual sections
│   │   ├── services/page.tsx # Detailed service offerings & deliverables
│   │   ├── our-works/page.tsx# Full portfolio gallery with category filters
│   │   ├── about/page.tsx    # About SmartRise Studio, mission & stats
│   │   ├── contact/page.tsx  # Extended contact & audit consultation page
│   │   └── admin/page.tsx    # Secure admin dashboard (CRUD portfolio manager)
│   ├── components/
│   │   ├── Navbar.tsx        # Responsive sticky navbar
│   │   ├── Footer.tsx        # Graphy minimal floating card footer
│   │   ├── HeroBannerSlider.tsx # 3K rotational hero banner slider
│   │   ├── PortfolioSection.tsx # Filterable portfolio grid
│   │   └── ProjectModal.tsx  # Lightbox preview modal (Image / Video / Web)
│   ├── lib/
│   │   ├── constants.ts      # Agency configuration, contacts, seed data
│   │   └── supabase.ts       # Supabase client initialization
│   └── types/
│       └── portfolio.ts      # TypeScript interfaces and models
├── spec.md                   # Complete Product & Technical Specification
├── agent.md                  # Autonomous Agent & Developer Playbook
├── supabase-schema.sql       # Database table definitions & RLS policies
└── package.json
```

---

## 🚦 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) v18.17.0 or higher
* `npm` v9 or higher

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/smartrise-studio.git
cd smartrise-studio
npm install
```

### 2. Configure Environment Variables (Optional)
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
> **Note:** If Supabase keys are omitted, the application runs automatically with local seed data and browser `localStorage` fallback.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🔑 Admin Access

Navigate to [http://localhost:3000/admin](http://localhost:3000/admin):
* **Default Local Demo Passcode:** `smartrise2026`
* Once logged in, you can create, modify, and delete portfolio projects.

---

## 🗄️ Supabase Database Setup

To enable cloud persistence across devices:
1. Create a free project on [Supabase](https://supabase.com).
2. Open the **SQL Editor** in the Supabase Dashboard.
3. Paste the contents of `supabase-schema.sql` and click **Run**.
4. Retrieve your **Project URL** and **Anon Key** from **Project Settings > API** and add them to `.env.local`.

---

## 🌐 Free Cloudflare Pages Deployment

This project is optimized for **100% free forever** deployment on **Cloudflare Pages**:

1. Push your code to GitHub.
2. In the [Cloudflare Dashboard](https://dash.cloudflare.com/):
   * Go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
   * Select your repository.
3. Build Configuration:
   * **Framework preset:** `Next.js (Static HTML Export)`
   * **Build command:** `npm run build`
   * **Build output directory:** `out`
4. Set Environment Variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
5. Click **Save and Deploy**.

---

## 📞 Direct Contact & Socials

* **Agency Name:** SmartRise Studio
* **WhatsApp / Call:** `+880 1304-630918`
* **Email:** `smartrisestudio@gmail.com`
* **Facebook Page:** [facebook.com/SmartRiseStudioo](https://www.facebook.com/SmartRiseStudioo/)
* **Service Regions:** United States, United Kingdom, Bangladesh

---

© 2026 SmartRise Studio. All rights reserved. • *Your Growth, Our Mission.*
