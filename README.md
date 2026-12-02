# 🚀 SmartRise Studio — Portfolio & Digital Growth Platform

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Cloudflare D1](https://img.shields.io/badge/Cloudflare-D1_%26_Pages-F38020?logo=cloudflare)](https://developers.cloudflare.com/d1/)

> **"Helping Businesses Grow Online"** • **"Create • Grow • Succeed."**

A modern digital agency portfolio platform built for **SmartRise Studio** to showcase Website Design, Video Editing Reels, and Graphic Design creatives while funneling inquiries directly to WhatsApp and managing all portfolio items globally via **Cloudflare D1** and `/admin`.

---

## 🌟 Key Features

### 1. 🖼️ 3K Hero Banner Slider & 3D Featured Works
* **Full-Bleed Master Banners (`3168 × 1344`):** Aspect-ratio locked (`aspect-[3168/1344]`) rotational hero banners with clickable hotspots.
* **3D Cover-Flow Showcase:** Interactive 1:1 square showcase carousel linking directly to category sections on `/our-works`.
* **4-Step Process & Audit CTA:** Dark navy `#070D1E` floating process card (`Discovery → Strategy → Creation → Growth`) and 3-field Audit form opening pre-filled WhatsApp chats.

### 2. 🎨 Clean "Our Works!" Showcase (`/our-works`)
* **Adaptive Category Rows:** Static card alignment for 1–2 items; automatic smooth edge-to-edge infinite marquee for 3+ items.
* **Dedicated Website Showcase (`/our-works/website`):** Clean website cards open a dedicated case-study page with full homepage screenshot preview and live site link.
* **Full-Viewport Video Lightbox:** Supports **Google Drive** video links (`/file/d/.../view`), **YouTube / Shorts**, **Vimeo**, and direct **`.mp4`** files with automatic `9:16` portrait / `16:9` landscape fitting.
* **Graphic Design Lightbox:** Full-resolution artwork preview on a `#070D1E` midnight canvas.

### 3. 🔒 Admin Dashboard (`/admin`) Powered by Cloudflare D1
* Manage Website, Video Editing, and Graphic Design projects directly from any device—no code edits or local PC storage required.
* Secure `HttpOnly` HMAC-SHA256 cookie authentication (`ADMIN_PASSWORD`, optional `ADMIN_EMAIL` & `AUTH_SECRET`).
* Supports **Cloudflare R2** (`MEDIA_BUCKET`) direct image uploads, compressed inline uploads, image URLs, and 1-click YouTube thumbnail extraction.
* Built-in `Sync Defaults to Database` and `Remove Old Demos in DB` utilities.
* Graceful `localStorage` fallback when running `npm run dev` locally without Cloudflare Wrangler.

---

## 🛠️ Tech Stack & Architecture

* **Frontend:** [Next.js 14](https://nextjs.org/) (App Router, `output: 'export'`), TypeScript, Tailwind CSS, Lucide React
* **API Layer:** [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/) (`functions/api/*`)
* **Database:** [Cloudflare D1](https://developers.cloudflare.com/d1/) (Serverless SQLite, zero auto-pausing)
* **Media Storage (Optional):** [Cloudflare R2](https://developers.cloudflare.com/r2/) via `MEDIA_BUCKET` binding
* **Local Dev Fallback:** HTML5 `localStorage`

---

## 📁 Project Structure

```
Portfolio/
├── d1-schema.sql                  # Cloudflare D1 SQLite table & index schema
├── functions/
│   ├── lib/                       # D1 helper, HMAC cookie auth, shared types
│   └── api/                       # /api/auth, /api/projects, /api/upload, /api/media/[key]
├── public/
│   ├── banners/                   # 3K hero banners
│   ├── images/                    # Agency logos
│   └── portfolio/                 # Website screenshots, video thumbnails & graphic creatives
├── src/
│   ├── app/                       # Home, Services, Our Works, Website Preview, About, Contact, Admin
│   ├── components/                # Navbar, Footer, HeroBannerSlider, PortfolioSection, ProjectModal, etc.
│   ├── lib/                       # constants.ts & portfolio.ts (D1 API client + URL helpers)
│   └── types/                     # TypeScript interfaces
├── spec.md                        # Product & technical specification
├── agent.md                       # AI agent & developer playbook
└── package.json
```

---

## 🚦 Local Development

### 1. Install Dependencies & Run Next.js Dev Server
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000). During `npm run dev` (without Cloudflare Pages Functions), `/admin` automatically runs in **Local Browser Storage Mode** with default passcode `smartrise2026`.

### 2. Build Static Output
```bash
npm run build
```

---

## 🌐 Cloudflare Pages + Cloudflare D1 Deployment Guide

1. **Create a D1 Database:**
   * Open [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Storage & Databases** → **D1 SQL Database** → **Create**.
   * Name it (e.g. `smartrise-portfolio-db`).
   * *(Optional)* Open the D1 **Console** tab and run the SQL from [`d1-schema.sql`](d1-schema.sql) (Functions also auto-create the table on first request).

2. **Deploy via Cloudflare Pages:**
   * Push this repository to GitHub.
   * Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git** and select your repo.
   * Build settings:
     * **Framework preset:** `Next.js (Static HTML Export)`
     * **Build command:** `npm run build`
     * **Build output directory:** `out`

3. **Bind D1 Database (Required):**
   * In your Cloudflare Pages project → **Settings** → **Bindings** (or **Functions > D1 database bindings**) → **Add**:
     * **Variable name:** `DB`
     * **D1 database:** select your new `smartrise-portfolio-db` (set for both Production & Preview).

4. **Set Admin Security Environment Variables (Recommended):**
   * Go to **Settings** → **Environment variables** and add:
     * `ADMIN_PASSWORD` = your strong admin password *(if omitted, defaults to `smartrise2026`)*
     * `AUTH_SECRET` = a long random secret string *(optional, signs session cookies)*
     * `ADMIN_EMAIL` = your admin email *(optional — if set, login requires both email & password)*

5. **(Optional) Bind Cloudflare R2 for Direct Image Uploads:**
   * Create an R2 bucket (e.g. `smartrise-media`), then in Pages **Settings → Bindings**, add an **R2 bucket** binding named `MEDIA_BUCKET`. Uploaded thumbnails and screenshots from `/admin` will then store in R2 and serve via `/api/media/<key>`.

6. **Redeploy & Sync:**
   * Trigger a new deployment (or push a commit) so the bindings take effect.
   * Visit `https://your-site.pages.dev/admin`, log in, and click **Sync Defaults to Database** (or **Add New Project**) to manage everything live from D1!

---

## 📞 Direct Contact & Socials

* **Agency Name:** SmartRise Studio
* **WhatsApp / Call:** `+880 1304-630918`
* **Email:** `smartrisestudio@gmail.com`
* **Facebook Page:** [facebook.com/SmartRiseStudioo](https://www.facebook.com/SmartRiseStudioo/)
* **Service Regions:** United States, United Kingdom, Bangladesh

---

© 2026 SmartRise Studio. All rights reserved. • *Your Growth, Our Mission.*
