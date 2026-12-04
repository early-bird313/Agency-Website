# SmartRise Studio — Technical & Product Specification (spec.md)

**Project Name:** SmartRise Studio Portfolio & Digital Growth Platform  
**Version:** 2.0.0  
**Status:** Production Ready  
**Last Updated:** December 2026  
**Target URL:** `http://localhost:3000` (Local) / Cloudflare Pages (Production)  
**Brand Slogan:** *"Helping Businesses Grow Online"* / *"Create • Grow • Succeed."*

---

## 1. Executive Summary & Purpose

SmartRise Studio is a high-growth digital creative agency providing four core services to businesses across the United States, United Kingdom, and Bangladesh:
1. **Website Design & Modern Web Development** (High-converting landing pages, e-commerce, interactive web applications)
2. **Video Editing & High-Retention Reels** (Cinematic video edits, 3-second hook Reels, TikToks, YouTube Shorts)
3. **Graphic Design & Social Media Creatives** (Social media posts, ad creatives, campaign banners, brand identity)
4. **Digital Marketing & Social Media Management** (Social media management, Meta ads, website traffic growth, YouTube video SEO, conversion tracking)

The primary goal of this web application is to act as a **high-converting visual portfolio and lead generation engine**, backed by **Cloudflare Pages + Cloudflare D1** so portfolio work can be managed cleanly from any device via `/admin`.

---

## 2. Brand Identity & Design System

### 2.1 Color Palette & Design Tokens
* **Page Base Background:** `#FAF8F5` (Warm Cream / Soft Canvas) — makes graphic designs, videos, and UI mockups stand out cleanly without harsh white glare.
* **Pure Neutral Contrast:** White (`#FFFFFF`) for floating navbar pills, project cards, and inputs.
* **Brand Primary (Electric Royal Blue):** `#044DF2`, `#2563EB` (`blue-600`), `#1D4ED8` (`blue-700`), with `#1D6BFF` / `#3B82F6` for dark-surface highlights.
* **Deep Brand Navy:** `#070D1E` / `#07132B` / `#0B132B` (used in Process card, Services & About two-tone panels, and floating Footer).
* **High-Contrast Text:** `#0A0A0A` / `#1C1917` (`stone-950` / `stone-900`) for primary typography.
* **Secondary Text:** `#57534E` (`stone-600`) and `#78716C` (`stone-500`).
* **Soft Form Surface:** `#E7E4DC` warm neutral card with high-contrast black CTA button on the homepage audit form.

### 2.2 Typography Hierarchy & Font Pairing
* **Font Pairing:** Exclusively powered by **Geist** and **Inter** (`src/app/globals.css` & `src/app/layout.tsx`):
  * **Headings & Display (`Geist`):** `h1, h2, h3, h4, h5, h6, .font-heading, .font-geist` (`letter-spacing: -0.025em`).
  * **Body & UI (`Inter`):** Paragraphs, descriptions, inputs, badges, and buttons.
* **Display Scale:**
  * Giant CTA words: `text-5xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[1.02]`.
  * Section Headers: `text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight`.
  * Body Text: `text-sm sm:text-base text-stone-600 leading-relaxed`.

### 2.3 Visual Rhythm & Spacing
* Container Max Width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
* Card Border Radius: `rounded-2xl` (16px), `rounded-3xl` (24px), `rounded-[28px]` / `rounded-[36px]`.

---

## 3. Technology Stack & Architecture

| Layer | Technology | Version / Platform | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router, Static Export) | `14.2.35` (`output: 'export'`) | Static frontend built to `out/` |
| **Language** | TypeScript | `^5` (`strict: true`) | Strict static typing across `src/` and `functions/` |
| **Styling** | Tailwind CSS | `^3.4.17` | Utility-first CSS & responsive design |
| **Icons** | Lucide React | `^0.475.0` | Lightweight SVG iconography |
| **Serverless API** | Cloudflare Pages Functions | `functions/api/*` | REST API for D1 portfolio CRUD, auth cookies, & R2 media |
| **Database** | Cloudflare D1 (SQLite) | Binding: `DB` | Persistent edge SQLite storage for `portfolio_projects` |
| **Media Storage** | Cloudflare R2 (Optional) | Binding: `MEDIA_BUCKET` | Optional object storage via `/api/upload` and `/api/media/[key]` |
| **Local Fallback** | HTML5 `localStorage` | Native | Seamless offline/dev fallback during `next dev` without Wrangler |

---

## 4. Site Structure & Page Specifications

### 4.1 Global Navigation (`src/components/Navbar.tsx`)
* **Type:** Fixed floating centered white pill navbar (`rounded-full bg-white/95 backdrop-blur-xl`).
* **Elements:**
  * **Left:** SmartRise Studio logo mark (`/images/logo-mark.png`).
  * **Center Desktop:** `Home`, `Services`, `Our Works`, `About Us`, `Contact Us` with active route highlighting.
  * **Right:** `Let's Talk` blue pill button opening WhatsApp directly. (No Admin Shield icon on public navbar; Admin is accessed directly at `/admin`.)
  * **Mobile Menu:** Floating white dropdown card under `< md`.

---

### 4.2 Home Page (`src/app/page.tsx`)

#### A. Hero Banner Slider (`src/components/HeroBannerSlider.tsx`)
* **Master Banners:** `public/banners/banner-main.jpg`, `banner-graphic.jpg`, `banner-video.jpg`, `banner-web.jpg` preserving `aspect-[3168/1344]` scaling with clickable CTA hotspots.
* **Controls:** Autoplay rotation, Previous/Next arrows, indicator pills, keyboard navigation, touch swipe.

#### B. 3D Cover-Flow "Featured Works!" Showcase
* **Concept:** Interactive 3D square (`1:1`) cover-flow carousel (`SHOWCASE_ITEMS`) with 2-second autoplay (pauses on hover), touch swipe, arrow controls, and direct links to `/our-works#graphic-design`, `/our-works#video-editing`, and `/our-works#website-design`.
* **Call to Action:** Prominent `See All Works →` pill button leading to `/our-works`.

#### C. Process Section ("From Idea to Measurable Growth")
* **Container:** Dark navy `#070D1E` floating rounded card (`rounded-[28px] sm:rounded-[36px]`).
* **4 Minimal Cards (`1`–`4`):** Understanding Your Business (`Discovery`), Planning Your Strategy (`Strategy`), Creating Digital Solutions (`Creation`), Launching & Driving Growth (`Growth`).

#### D. Brand CTA & Compact Audit Form
* **Left Column:** Bold black typography `Create, Grow, Succeed.` (with blue period) sitting directly on `#FAF8F5`.
* **Right Column:** Warm gray `#E7E4DC` card (`Tell us what to audit`) with 3 fields (`Your Name`, `Your Email`, `What to audit / Message`) and solid black `Request Free Audit →` button opening pre-filled WhatsApp chat.

#### E. Floating Dark Navy Footer (`src/components/Footer.tsx`)
* **Container:** Dark `#070D1E` floating rounded card (`rounded-[28px] sm:rounded-[36px]`).
* **Contents:** Agency mark & mission bio, 3 social links (Facebook, WhatsApp, Instagram), 3 navigation columns (`Services`, `Explore`, `Connect`), copyright bar, and slogan `Your Growth, Our Mission.`.

---

### 4.3 Services Page (`src/app/services/page.tsx`)
* Clean centered display header (`Everything Your Brand Needs to Stand Out & Scale` with `#044DF2` accent).
* 4 full-width two-tone split cards (`Website Design & Development`, `Video Editing Services`, `Graphic Design Solutions`, `Digital Marketing & Social Media Management`):
  * **Left White Panel:** Service overview, tagline, description, `Discuss on WhatsApp`, and `Request Free Audit` buttons.
  * **Right `#07132B` Navy Panel:** `What's Included` bullet checklist.

---

### 4.4 Our Works Portfolio (`src/app/our-works/page.tsx`, `PortfolioSection.tsx`, `PortfolioMarqueeRow.tsx`)
* **Header:** Minimal `Our Works!` (`Works!` in `#044DF2`) + subtitle (no pill tags above headings).
* **Adaptive Category Rows (`Website Design`, `Video Editing`, `Graphic Design`):**
  * Renders a clean static row when a category has `1–2` items and automatically activates an edge-to-edge auto-scrolling infinite marquee (`60fps` GPU transform, pause on hover/touch, no arrow/pause buttons or side fade overlays) when `3+` items exist.
  * Skeleton loading state prevents flash/overwrite on page reload while `/api/projects` loads from D1.
* **Website Cards & Dedicated Preview Page (`src/app/our-works/website/page.tsx`):**
  * Minimal website card displays thumbnail (`object-contain` on `#27282C`) + Title + Subtitle/Description.
  * Clicking navigates to `/our-works/website?id=<id>` displaying project title, description, tags, `Visit Live Website` & `Build Similar Site` CTAs, and an unobstructed full-page homepage preview (`fullScreenshotUrl || imageUrl`).
* **Video Editing Cards & Full-Viewport Lightbox (`src/components/ProjectModal.tsx`):**
  * Minimal card displays thumbnail + Play overlay + Title + Subtitle/Description (no category/client/hashtag pills).
  * Clicking opens a clean full-viewport lightbox (`aspect-[9/16]` for vertical Reels/Shorts or `aspect-video` for landscape) without headers, tags, or footer bars.
  * Supports **Google Drive** (`/file/d/.../view` -> `/preview`), **YouTube / YouTube Shorts**, **Vimeo**, and direct **`.mp4`/`.webm`/`.mov`** with automatic orientation detection.
* **Graphic Design Cards & Lightbox (`src/components/ProjectModal.tsx`):**
  * Minimal card displays clean unobstructed artwork (`object-contain` over blurred ambient fill inside `aspect-[4/3]`, matching Video Editing card layout with Title + Subtitle only — no category badge, client label, or `#tags`), opening a clean modal with artwork preview and description.

---

### 4.5 About Us Page (`src/app/about/page.tsx`, `src/components/AboutSection.tsx`)
* Centered header (`About SmartRise Studio` — *"Your Business, Our Digital Responsibility."*).
* Split card: Story panel + `#07132B` dark navy `One Partner. Everything Digital.` panel.
* `Our Mission` & `Our Vision` bento cards + closing CTA (`You Handle the Business. We'll Handle the Digital.`).

---

### 4.6 Contact Page (`src/app/contact/page.tsx`, `src/components/ContactSection.tsx`)
* Direct 3-card contact hub (`WhatsApp` with copyable number, `Facebook @SmartRiseStudioo`, `Email` with copyable address).

---

### 4.7 Admin Dashboard & Cloudflare D1 API (`src/app/admin/page.tsx`, `functions/api/*`)
* **Authentication (`functions/api/auth.ts`):**
  * Web Crypto HMAC-SHA256 signed `HttpOnly` cookie session (`smartrise_admin_session`, 7-day expiry).
  * Uses `ADMIN_PASSWORD` (and optional `ADMIN_EMAIL` + `AUTH_SECRET`) from Cloudflare Pages Environment Variables, falling back to `smartrise2026` until `ADMIN_PASSWORD` is configured.
* **Portfolio API (`functions/api/projects.ts`):**
  * `GET`, `POST`, `PUT`, `DELETE` backed by Cloudflare D1 (`DB` binding, auto-creating `portfolio_projects` table via `ensurePortfolioTable` or `d1-schema.sql`).
  * Supports single CRUD, batch `Sync Defaults to Database`, and `Remove Old Demos in DB` cleanup.
* **Media Upload API (`functions/api/upload.ts`, `functions/api/media/[key].ts`):**
  * When R2 (`MEDIA_BUCKET` binding) is attached, uploads images directly to R2 and serves them at `/api/media/<key>`.
  * When R2 is not attached, `/admin` supports external/local image URLs and client-side compressed inline uploads.

---

## 5. WhatsApp Automated Integration Logic

All inquiry CTAs use `buildWhatsAppUrl()` (`src/lib/portfolio.ts`) to format pre-filled WhatsApp messages targeting `+8801304630918`:

```typescript
export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = (AGENCY_INFO.whatsappNumber || '01304630918').replace(/^0+/, '');
  return `https://wa.me/88${cleanPhone}?text=${encodeURIComponent(
    `Hello SmartRise Studio! ${message}`
  )}`;
}
```

---

## 6. Non-Functional Specifications

1. **Performance & Core Web Vitals:**
   * Static HTML export (`out/`) served from Cloudflare Pages global edge network.
   * Zero-CLS responsive aspect ratios (`aspect-[3168/1344]` hero, `aspect-[4/3]` cards, `aspect-[9/16]` / `aspect-video` lightbox).
2. **Mobile Responsiveness:**
   * Tested across Mobile (`390px`), Tablet (`768px`), Laptop (`1280px`), and Desktop (`1440px+`) with `overflow-x: hidden`.
3. **SEO & Metadata:**
   * Per-route `metadata` exports and SmartRise Studio rounded-square favicon/icon set (`public/favicon.ico`, `favicon-32x32.png`, `favicon-192x192.png`, `apple-touch-icon.png`).
