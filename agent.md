# SmartRise Studio — AI Agent & Developer Playbook (agent.md)

**Target Codebase:** SmartRise Studio Portfolio Platform  
**Target Audience:** Autonomous Coding Agents, Subagents, and Human Engineers  
**Operating Environment:** Windows PowerShell / Node.js 18+ / Next.js 14 (Static Export) + Cloudflare Pages Functions + Cloudflare D1

---

## 1. Prime Directives & Rules of Engagement

1. **Protect Brand Alignment Above All Else:**
   * Primary Background: Warm cream/off-white (`#FAF8F5`). Do not switch the body background to stark `#FFFFFF` or generic gray.
   * Primary Brand Blue: Royal Electric Blue (`#044DF2`, `#1D4ED8` to `#2563EB`, accent `#1D6BFF` / `#3B82F6`).
   * Primary Dark: Deep Navy (`#070D1E` / `#07132B` / `#0B132B`).
   * Never introduce random color palettes that clash with the agency brand identity.

2. **Respect Specific Design Decisions:**
   * **Navbar:** Centered floating white pill navbar. Do **NOT** add an Admin Shield icon to the public navigation bar. Admin is accessed directly at `/admin`.
   * **Hero Banners:** Maintain the `aspect-[3168/1344]` ratio. Do not hardcode fixed pixel heights that crop banner copy.
   * **CTA Section:** `"Create, Grow, Succeed."` must stay in bold black font (`text-stone-950 font-black`) directly on `#FAF8F5` with NO dark card behind it.
   * **Audit Form:** Keep only 3 fields (`Your Name`, `Your Email`, `What to audit / Message`) without extra clutter subtexts.
   * **Our Works Cards (`PortfolioSection.tsx`):** Keep Website and Video cards minimal (clean thumbnail + title + subtitle/description only; no browser chrome dots, client pills, or hashtag rows). No `ContactSection` at the bottom of `/our-works` or `/services`.
   * **Video Lightbox (`ProjectModal.tsx`):** Full-viewport clean player without header badges or WhatsApp footer bars; preserve `9:16` vs `16:9` aspect fitting.
   * **Footer:** Dark `#070D1E` floating rounded card (`rounded-[28px] sm:rounded-[36px]`) matching the Process card.

3. **PowerShell & Build CLI Rules (Windows):**
   * **NEVER** chain commands with `&&` in PowerShell (use `;` or `if ($LASTEXITCODE -eq 0)`).
   * In restricted execution-policy environments, invoke `npm.cmd` and `npx.cmd` instead of `npm`/`npx`.
   * Verify TypeScript & build with `npx.cmd tsc --noEmit` and `npm.cmd run build` before committing/pushing.

4. **Security & Secrets Hygiene:**
   * Never commit `.env.local`, GitHub tokens, `ADMIN_PASSWORD`, or `AUTH_SECRET` to Git.
   * Keep `functions/` completely self-contained (Web APIs + Web Crypto only; no Node-only APIs or `@/` imports so Cloudflare Pages Functions compile cleanly).

---

## 2. Directory Architecture & File Responsibilities

```
Portfolio/
├── d1-schema.sql                  # Cloudflare D1 (SQLite) table & index schema
├── functions/                     # Cloudflare Pages Functions (API & R2 Media)
│   ├── lib/
│   │   ├── types.ts               # D1, R2, Env & PagesContext TypeScript interfaces
│   │   ├── db.ts                  # D1 table auto-init, row mapper, validation
│   │   └── auth.ts                # HMAC-SHA256 HttpOnly cookie auth helpers
│   └── api/
│       ├── auth.ts                # GET/POST/DELETE /api/auth (Admin login/logout/status)
│       ├── projects.ts            # GET/POST/PUT/DELETE /api/projects (D1 CRUD)
│       ├── upload.ts              # POST /api/upload (R2 media upload when bound)
│       └── media/[key].ts         # GET /api/media/:key (serves R2 assets)
├── public/
│   ├── banners/                   # Hero banners (3168x1344)
│   ├── images/                    # Agency logos (logo.jpg, logo-mark.png)
│   ├── portfolio/                 # Real work thumbnails, screenshots, graphics
│   └── favicon.ico / *.png        # Rounded-square SmartRise Studio icons
├── src/
│   ├── app/
│   │   ├── globals.css            # Global styles, Geist & Inter imports, #FAF8F5 base
│   │   ├── layout.tsx             # Root layout & icon/OpenGraph metadata
│   │   ├── page.tsx               # Homepage (Hero, Featured Works, Process, Audit CTA)
│   │   ├── services/page.tsx      # Two-tone split Services cards
│   │   ├── our-works/page.tsx     # Portfolio showcase page
│   │   ├── our-works/website/page.tsx # Dedicated full-page website preview & live link
│   │   ├── about/page.tsx         # About page wrapper
│   │   ├── contact/page.tsx       # Direct WhatsApp / Facebook / Email contact page
│   │   └── admin/page.tsx         # Admin dashboard (D1/R2 + local dev fallback)
│   ├── components/
│   │   ├── Navbar.tsx             # Floating pill header navigation
│   │   ├── Footer.tsx             # Dark navy floating card footer
│   │   ├── HeroBannerSlider.tsx   # Full-width hero slider
│   │   ├── PortfolioSection.tsx   # Portfolio rows & card renderers
│   │   ├── PortfolioMarqueeRow.tsx# Static grid (1-2 items) or infinite marquee (3+ items)
│   │   ├── ProjectModal.tsx       # Full-viewport video lightbox & graphic modal
│   │   ├── AboutSection.tsx       # Story, partner, mission & vision sections
│   │   └── ContactSection.tsx     # 3-card direct contact section
│   ├── lib/
│   │   ├── constants.ts           # AGENCY_INFO & default INITIAL_PORTFOLIO_ITEMS
│   │   └── portfolio.ts           # D1 API client, local fallback, URL & YouTube/Drive helpers
│   └── types/
│       └── portfolio.ts           # PortfolioItem & PortfolioCategory TypeScript types
├── spec.md                        # Product & technical specification
├── agent.md                       # This playbook
├── README.md                      # Human developer & deployment guide
└── package.json                   # Project dependencies & scripts
```

---

## 3. Coding Standards & Conventions

### 3.1 Next.js Static Export (`output: 'export'`)
* Every client-interactive component (`useState`, `useEffect`, `window`, `fetch` mutations) **MUST** start with `'use client';` at line 1.
* `next.config.mjs` sets `output: 'export'` and `images: { unoptimized: true }` — do not introduce dynamic server components or `next/headers` inside `src/app/`.
* All server-side API routes belong under `functions/api/` (Cloudflare Pages Functions), never under `src/app/api/`.
* Use `next/link` for internal routing and `target="_blank" rel="noopener noreferrer"` for external URLs.

### 3.2 TypeScript Conventions
* Strict mode (`"strict": true`) is enabled across `src/` and `functions/`.
* Never use `any` in props, state, or API handlers; use typed interfaces or `unknown` with narrowing.
* Core data model (`src/types/portfolio.ts`):
  ```typescript
  export type PortfolioCategory = 'all' | 'graphic-design' | 'video-editing' | 'web-development';

  export interface PortfolioItem {
    id: string;
    title: string;
    category: 'graphic-design' | 'video-editing' | 'web-development';
    description: string;
    imageUrl: string;
    fullScreenshotUrl?: string;
    videoUrl?: string;
    liveDemoUrl?: string;
    tags: string[];
    client?: string;
    createdAt?: string;
    featured?: boolean;
  }
  ```

### 3.3 Cloudflare D1 & Local Fallback Rules
* Public portfolio views (`PortfolioSection.tsx`, `our-works/website/page.tsx`) must always load via `loadPortfolioProjects()` / `loadPortfolioProjectsWithMeta()` from `@/lib/portfolio`.
* When `/api/projects` is available (Cloudflare Pages):
  * `200` with items -> render D1 rows (passing through `reconcileLegacyDemos`).
  * `200` with `[]` -> fall back to `INITIAL_PORTFOLIO_ITEMS` until items are synced/added in `/admin`.
  * `503` / `500` -> return `INITIAL_PORTFOLIO_ITEMS` + `dbError` (do **not** fall back to stale `localStorage`).
* When `/api/projects` is unavailable (`404` during local `next dev`):
  * Gracefully fall back to `localStorage` (`smartrise_portfolio_items`) and `INITIAL_PORTFOLIO_ITEMS`.

### 3.4 Media URL Helpers (`src/lib/portfolio.ts`)
* Reuse `normalizeExternalUrl()`, `extractYouTubeId()`, `getYouTubeThumbnailUrl()`, `extractGoogleDriveFileId()`, and `buildWhatsAppUrl()` rather than duplicating URL parsing.

---

## 4. QA Verification Checklist for Agents

1. **Type & Production Build Check:** Run `npx.cmd tsc --noEmit` and `npm.cmd run build` (must generate all 10 static routes cleanly and compile `functions/**/*.ts` with 0 errors).
2. **Visual & Responsive Verification:** Check desktop (`1280px+`) and mobile (`390px`) for zero horizontal overflow, proper `9:16` / `16:9` video modal fitting, and clean `#FAF8F5` card alignment.
3. **Admin & D1 Verification:**
   * Locally (`next dev`): test `/admin` login (`smartrise2026`), add/edit/delete, and `Reset Defaults`.
   * Live (Cloudflare Pages): verify `DB` binding in `/api/auth`, test `Sync Defaults to Database`, CRUD mutations, and verify `/our-works` updates across devices.
4. **Git Hygiene:** Check `git status` and commit using conventional prefixes (`feat:`, `fix:`, `style:`, `docs:`, `refactor:`).

---

## 5. Common Pitfalls & Solutions

| Issue | Cause | Solution |
| :--- | :--- | :--- |
| **PowerShell `&&` Error** | `&&` is unsupported in PowerShell 5.1 | Use `;` or `if ($LASTEXITCODE -eq 0)` |
| **PowerShell `npm.ps1` Blocked** | Execution policy disables `.ps1` wrappers | Run `npm.cmd` and `npx.cmd` |
| **D1 Binding Missing (`503`)** | Cloudflare Pages lacks `DB` binding | Bind your D1 database as `DB` in **Pages > Settings > Functions > Bindings** and redeploy |
| **Local `next dev` has no `/api/*`** | `next dev` does not execute `functions/` | App falls back to `localStorage`; use `npx wrangler pages dev out` to test D1 locally |
| **Hero Banner Crop** | Fixed pixel heights on slider | Always keep `aspect-[3168/1344]` with `w-full h-auto` |
| **Google Drive Video Won't Play** | File is private or folder link used | Share individual file (`/file/d/.../view`) as **"Anyone with the link" (Viewer)** |
