# SmartRise Studio — Portfolio Website

A modern, minimalist, high-converting portfolio website for **SmartRise Studio** (*"Helping Businesses Grow Online"*).

Built with **Next.js (App Router)**, **Tailwind CSS**, and **Supabase**, designed to be deployed for **100% free forever** on **Cloudflare Pages** (or GitHub Pages/Vercel).

---

## ✨ Features

- **Minimalist & Clean Branding:** 
  - Pure white background with Electric Royal Blue (`#0052FF`) & Midnight Navy (`#0A1128`) accents matching the official SmartRise Studio logo.
- **Showcase Across 3 Core Services:**
  - 🎨 **Graphic Design:** Lightbox zoom preview for social media posts, brand identities, and campaign banners.
  - 🎬 **Video Editing:** Responsive embedded video player (YouTube/Vimeo) for Reels, Shorts, and long-form video edits.
  - 💻 **Web Development:** Device mockup screenshot preview with instant **Live Demo** link button and tech stack tags.
- **Interactive Lightbox / Modal:** Visitors can preview high-resolution images, watch videos, or check live websites without page reloads.
- **Frictionless Direct Contact:**
  - One-click **WhatsApp Direct Chat** (`01304630918`) with pre-filled message text.
  - Official **Facebook Page** direct link (`https://www.facebook.com/SmartRiseStudioo/`).
  - Direct **Email** button with quick copy-to-clipboard functionality (`smartrisestudio@gmail.com`).
- **Full-Featured Admin Dashboard (`/admin`):**
  - Secure authentication (via Supabase Auth or Local Demo Passcode).
  - Add new projects with custom categories, tags, images, video links, or live demo URLs.
  - Edit or delete projects with live synchronization.
  - Real-time fallback to local storage if Supabase is not yet configured.

---

## 🚀 Running Locally

```bash
# 1. Install dependencies (already installed)
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

### Admin Access
Navigate to [http://localhost:3000/admin](http://localhost:3000/admin):
- **Default Local Demo Passcode:** `smartrise2026`

---

## 🌐 100% Free Cloudflare Pages Deployment Guide

Cloudflare Pages provides **unlimited bandwidth**, global high-speed CDN, free SSL, and free custom domain support.

### Step 1: Push project to GitHub
```bash
git init
git add .
git commit -m "Initial commit for SmartRise Studio Portfolio"
# Create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/smartrise-studio.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Cloudflare Pages
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
2. Select your repository `smartrise-studio`.
3. In Build settings:
   - **Framework preset:** `Next.js (Static HTML Export)` or `Next.js`
   - **Build command:** `npx @cloudflare/next-on-pages` or `npm run build`
   - **Build output directory:** `.next` or `out`
4. Click **Save and Deploy**. Your site will be live instantly!

---

## 🗄️ Setting Up Free Supabase (Database & Storage)

1. Sign up for free at [supabase.com](https://supabase.com).
2. Create a new free project (e.g. `smartrise-portfolio`).
3. In the Supabase Dashboard, go to **SQL Editor** > click **New query**.
4. Copy and paste the contents of `supabase-schema.sql` into the editor and click **Run**.
5. Go to **Project Settings** > **API**:
   - Copy **Project URL**
   - Copy **anon / public** key
6. Create a `.env.local` file in this directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
7. To create an Admin user: Go to **Authentication** > **Users** > **Add user** > Enter your email and password.
   Now you can log in to `/admin` using your email and password!
