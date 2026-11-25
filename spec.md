# SmartRise Studio — Technical & Product Specification (spec.md)

**Project Name:** SmartRise Studio Portfolio & Digital Growth Platform  
**Version:** 1.0.0  
**Status:** Production Ready  
**Last Updated:** November 2026  
**Target URL:** `http://localhost:3000`  
**Brand Slogan:** *"Helping Businesses Grow Online"* / *"Create • Grow • Succeed."*

---

## 1. Executive Summary & Purpose

SmartRise Studio is a high-growth digital creative agency providing three primary services to businesses across the United States, United Kingdom, and Bangladesh:
1. **Graphic Design & Social Media Creatives** (Social media posts, ad creatives, campaign banners, brand identity)
2. **Video Editing & High-Retention Reels** (Cinematic video edits, 3-second hook Reels, TikToks, YouTube Shorts)
3. **Website Design & Modern Web Development** (High-converting landing pages, e-commerce, interactive web applications)
4. **Digital Marketing & Growth Ads** (Performance marketing, media buying, ROI optimization)

The primary goal of this web application is to act as a **high-converting visual portfolio and lead generation engine**. Every visual section is engineered to build credibility, showcase scroll-stopping creative work, and funnel qualified business owners directly into a frictionless WhatsApp conversation or audit consultation within 30 seconds.

---

## 2. Brand Identity & Design System

### 2.1 Color Palette & Design Tokens
* **Page Base Background:** `#FAF8F5` (Warm Cream / Soft Canvas) — chosen to make graphic designs, videos, and UI mockups pop without sterile hospital-white glare.
* **Pure Neutral Contrast:** White (`#FFFFFF`) used for card containers, modals, and input surfaces.
* **Brand Primary (Electric Royal Blue):** `#2563EB` (Tailwind `blue-600`) and `#1D4ED8` (`blue-700`), with `#3B82F6` (`blue-500`) for glow highlights.
* **Deep Brand Navy:** `#0B132B` / `#0A1128` (used in logo symbolism and dark UI highlights).
* **High-Contrast Text:** `#0A0A0A` / `#1C1917` (Tailwind `stone-950` / `stone-900`) for primary typography.
* **Secondary Text:** `#57534E` (`stone-600`) and `#78716C` (`stone-500`).
* **Accent Highlights:**
  * Mint Green (`#4ADE80` / `emerald-400`): High-converting action items & checkmarks.
  * Cyan Accent (`#38BDF8` / `sky-400`): Tech stack badges & process indicators.

### 2.2 Typography Hierarchy & Font Pairing
* **Font Pairing:** Exclusively powered by **Geist** and **Inter** across the entire platform (except header banners, which are standalone 3K artwork):
  * **Headings & Display Typography (`Geist`):** `h1, h2, h3, h4, h5, h6, .font-heading, .font-geist` use Vercel's precision geometric font `Geist` (`font-black` / `font-extrabold`, letter-spacing: `-0.025em`).
  * **Body Copy & UI Elements (`Inter`):** All paragraphs, body descriptions, form inputs, labels, navigation items, badges, and buttons use `Inter` for optimal readability and micro-typography.
* **Display Scale:**
  * Giant CTA words: `text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight leading-[1.02]`.
* **Section Headers:** `text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight`.
* **Body Text:** `text-sm sm:text-base text-stone-600 leading-relaxed font-normal`.
* **Micro-copy & Badges:** `text-xs font-bold uppercase tracking-wider`.

### 2.3 Visual Rhythm & Spacing
* Container Max Width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
* Standard Card Border Radius: `rounded-2xl` (16px), `rounded-3xl` (24px), or `rounded-[32px]` (32px).
* Shadows: Soft multi-layered ambient shadows (`shadow-sm`, `shadow-md`, `shadow-xl`, and colored glow shadows `shadow-[0_0_50px_rgba(37,99,235,0.45)]`).

---

## 3. Technology Stack & Architecture

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `14.2.23` | Server-side rendering, client hydration, asset pipeline |
| **Language** | TypeScript | `^5.0.0` | Strict static typing across components, models, and API |
| **Styling** | Tailwind CSS | `^3.4.17` | Utility-first CSS, custom design tokens, responsive breakpoints |
| **Icons** | Lucide React | `^0.475.0` | Consistent, lightweight SVG iconography |
| **Database & Auth** | Supabase JS SDK | `^2.48.1` | PostgreSQL persistence for portfolio items and admin auth |
| **Local Fallback** | HTML5 LocalStorage | Native | Zero-dependency offline/demo fallback when Supabase keys are unset |
| **Image Optimization** | `next/image` | Native | Responsive srcset, lazy loading, WebP/AVIF delivery |

---

## 4. Site Structure & Page Specifications

### 4.1 Global Navigation (`src/components/Navbar.tsx`)
* **Type:** Sticky / Fixed top navbar (`fixed top-0 left-0 right-0 z-50 h-16 sm:h-18`).
* **Visual States:**
  * Default: `bg-[#FAF8F5]/90 backdrop-blur-sm border-b border-[#E8E2D8]/60`.
  * Scrolled (>15px): `bg-[#FAF8F5]/95 backdrop-blur-md shadow-xs border-b border-[#E8E2D8]`.
* **Elements:**
  * **Brand Identity (Left):** Official logo square (`48x48px`) with subtle rounded border + `SmartRise Studio` typography. Subtitles like "Digital Agency" removed for clean minimalism.
  * **Nav Links (Center Desktop):** `Home`, `Services`, `Our Works`, `About Us`, `Contact Us`. Dynamic active route underline indicator.
  * **Action CTA (Right):** "Let's Talk ↗" blue pill button opening WhatsApp direct chat. (Admin shield button removed from public view).
  * **Mobile Menu:** Hamburger toggle button animating to full-screen dropdown drawer for viewports under `768px`.

---

### 4.2 Home Page (`src/app/page.tsx`)

#### A. Hero Banner Slider (`src/components/HeroBannerSlider.tsx`)
* **Banner Resolution:** Full-bleed 3K Master Banners (`3168 x 1344` aspect ratio `aspect-[3168/1344]`).
* **Slides (4 Rotational Master Banners):**
  1. `banner-graphic-design-3k.png`: Graphic Design solutions banner with clickable CTA hotspot.
  2. `banner-video-editing-3k.png`: Video Editing & Cinematic Reels banner.
  3. `banner-web-dev-3k.png`: High-converting website design & landing pages.
  4. `banner-growth-3k.png`: All-in-one digital growth & ads banner.
* **Controls:**
  * Autoplay timer: 6 seconds per slide with pause on mouse hover.
  * Manual navigation: Previous/Next arrows with sleek backdrop blur circles.
  * Bottom indicator pills: Active slide width expansion (`w-8` vs `w-2.5`).
  * Keyboard support: ArrowLeft and ArrowRight navigation.
  * Responsive Scaling: Maintains aspect ratio across mobile (`390px`), tablet (`768px`), and ultra-wide (`1440px+`) with zero cropping of critical text.

#### B. 3D Cover-Flow "Featured Works" Showcase
* **Concept:** Interactive 3D carousel inspired by Apple Cover-Flow and modern portfolio galleries.
* **Multi-Format Work Samples:**
  * Graphic Design sample (Ad creative with high visual hierarchy).
  * Cinematic Video sample (Video player overlay with centered Play button icon).
  * Website UI Mockup (Responsive web app mockup with clean device frame).
* **Behaviors:**
  * 4-second automatic carousel progression.
  * Click-to-activate slide navigation.
  * Previous / Next circular arrow buttons below carousel.
  * Direct CTA button: "See All Works →" linking to `/our-works`.

#### C. Process Flow Diagram ("From Idea to Measurable Growth")
* **Concept:** Dark cyber-tech workflow architecture inspired by modern SaaS process maps.
* **Structure:**
  * Central Core Hub: Glowing blue neon SmartRise core pulse icon.
  * 4 Interactive Growth Nodes:
    * **Step 01:** Understanding Goals & Brand Discovery.
    * **Step 02:** Market Research & Strategy Blueprint.
    * **Step 03:** Content Creation & High-Speed Asset Production.
    * **Step 04:** Campaign Launch, Monitoring & Continuous ROI Optimization.
  * Connecting glowing data bus lines linking steps to the central hub.

#### D. Brand CTA & Audit Section (`ContactSection`)
* **Left Column:**
  * Huge bold black typography:
    ```
    Create,
    Grow,
    Succeed.
    ```
  * Style: `text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight text-stone-950`.
  * Accented with SmartRise electric blue dot on `Succeed.`.
  * Descriptive mission value statement.
  * No outer container box underneath — text sits directly and cleanly on the `#FAF8F5` background.
* **Right Column:**
  * Compact glowing brand-blue form card (`bg-gradient-to-br from-[#1E40AF] via-[#1D4ED8] to-[#0F1E4A]`, glowing border `border-2 border-blue-400/60`, ambient glow `shadow-[0_0_50px_rgba(37,99,235,0.45)]`).
  * Header: `Tell us what to audit` (concise, no extra clutter).
  * 3 Clean Input Fields:
    1. `Your Name` (text, required)
    2. `Your Email` (email, required)
    3. `What to audit / Message` (textarea, required)
  * Submit Button: High-contrast white button (`bg-white text-blue-900 font-black`) "Request Free Audit →".
  * Action: Generates formatted pre-filled WhatsApp message and opens WhatsApp instantly in a new window.

#### E. Graphy-Style Minimal Floating Footer (`src/components/Footer.tsx`)
* **Container:** Floating rounded shape card (`rounded-[28px] sm:rounded-[36px] bg-white border border-stone-200/90 shadow-sm relative overflow-hidden`).
* **Left Column:** Agency logo badge, "SmartRise Studio" brand title, bio statement, and 5 circular social links (Facebook, WhatsApp, Instagram, LinkedIn, X/Twitter).
* **Right Columns (3 Links Columns):**
  * **Services:** Graphic Design, Video Editing, Website Design, Digital Marketing.
  * **Explore:** Home, Our Works, About Us, Contact Us.
  * **Connect:** WhatsApp Chat, Email link, Facebook Page, Request Free Audit.
* **Bottom Bar:** Divider line, copyright `© 2026 SmartRise Studio. All rights reserved.`, and slogan `Your Growth, Our Mission.`.

---

### 4.3 Services Page (`src/app/services/page.tsx`)
* In-depth showcase for each of the 4 core disciplines.
* Feature grids detailing deliverables, turnaround times, and revision policies.
* ROI calculation and business benefit breakdown.
* Direct WhatsApp inquiry button mapped specifically to each individual service.

---

### 4.4 Our Works Portfolio & Lightbox (`src/app/our-works/page.tsx`)
* **Category Filters:** `All`, `Graphic Design`, `Video Editing`, `Web Development`.
* **Grid Display:** Responsive masonry/grid with image thumbnails, tags, and client names.
* **Interactive Project Modal (`src/components/ProjectModal.tsx`):**
  * Opens upon clicking any portfolio card.
  * High-resolution image zoom.
  * Responsive 16:9 embedded video player for YouTube / Vimeo videos.
  * "Live Demo" external link for web development projects.
  * Direct "Inquire About Similar Project" WhatsApp button with pre-filled project title.

---

### 4.5 About Us Page (`src/app/about/page.tsx`)
* Story of SmartRise Studio, founding vision, and mission.
* Agency metrics: Projects completed, average client ROI improvement, client retention rate.
* Core guiding principles: Visual Retention First, Data-Driven Iteration, Zero Fluff Communication.

---

### 4.6 Contact Page (`src/app/contact/page.tsx`)
* Dual-channel contact layout:
  * Left: Direct agency communication details (WhatsApp phone, email, Facebook page, location info).
  * Right: Comprehensive audit request form with service selector, website/page link, and message textarea.

---

### 4.7 Admin Dashboard (`src/app/admin/page.tsx`)
* **Security:**
  * Dual-mode authentication: Supabase Auth (when credentials exist) OR Local Demo Passcode (`smartrise2026`).
* **Capabilities:**
  * View complete list of portfolio items with category filters.
  * Add new portfolio project with fields: Title, Category, Description, Image URL, Video URL, Live Demo URL, Client, Tags, Featured Flag.
  * Edit existing portfolio projects.
  * Delete projects with confirmation safety.
  * Automatic synchronization with Supabase PostgreSQL and fallback sync with browser LocalStorage.

---

## 5. WhatsApp Automated Integration Logic

All user inquiries generate structured WhatsApp messages to ensure rapid 15-minute response times without requiring server-side SMTP mail setups:

```typescript
// Helper format
export function buildWhatsAppUrl(message: string): string {
  const phone = '8801304630918';
  return `https://wa.me/${phone}?text=${encodeURIComponent(
    `Hello SmartRise Studio! ${message}`
  )}`;
}
```

**Standard Audit Request Output:**
```
Hello SmartRise Studio! I'm requesting a Free Audit.
• Name: Alex Morgan
• Email: alex@example.com
• What to audit / Message: https://facebook.com/mybusinesspage
```

---

## 6. Non-Functional Specifications

1. **Performance & Core Web Vitals:**
   * Largest Contentful Paint (LCP) optimized through preloaded 3K hero banners.
   * Cumulative Layout Shift (CLS) near zero by fixing aspect ratios on images and slider containers (`aspect-[3168/1344]`).
   * First Input Delay (FID) minimized through standard React client hydration.
2. **Mobile Responsiveness:**
   * Breakpoints tested: Mobile (`390px`, `414px`), Tablet (`768px`, `820px`), Laptop (`1024px`, `1280px`), Desktop (`1440px`, `1920px`).
   * Zero horizontal scrollbar overflow.
3. **SEO & Social Sharing:**
   * Dynamic OpenGraph metadata (`title`, `description`, `images`).
   * Semantic HTML tags (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
