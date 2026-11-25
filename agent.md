# SmartRise Studio — AI Agent & Developer Playbook (agent.md)

**Target Codebase:** SmartRise Studio Portfolio Platform  
**Target Audience:** Autonomous Coding Agents, Subagents, and Human Engineers  
**Operating Environment:** Windows PowerShell / Node.js 18+ / Next.js 14 (App Router)

---

## 1. Prime Directives & Rules of Engagement

1. **Protect Brand Alignment Above All Else:**
   * Primary Background: Warm cream/off-white (`#FAF8F5`). Do not switch the body background to stark `#FFFFFF` or generic gray.
   * Primary Brand Blue: Royal Electric Blue (`#1D4ED8` to `#2563EB`, accent `#3B82F6`).
   * Primary Dark: Midnight Navy (`#0A1128` / `#0B132B`).
   * Never introduce random color palettes (e.g. orange, magenta, brown) that clash with the agency brand identity.

2. **Respect the Specific Design Decisions:**
   * **Hero Banners:** Always maintain the 3K master banner ratio (`3168 x 1344` or `aspect-[3168/1344]`). Do not hardcode fixed pixel heights that cause text cropping when zoomed in/out.
   * **Navbar:** Do NOT add an Admin Shield icon to the public navigation bar. The Admin Dashboard is reached directly via `/admin`.
   * **CTA Section:** "Create, Grow, Succeed." must be in bold, high-contrast BLACK font (`text-stone-950 font-black`) directly on the `#FAF8F5` background, with NO dark card shape underneath it. Only the form card on the right gets the glowing brand-blue background.
   * **Audit Form:** Must contain only 3 fields: Name, Email, and Message/What to audit. Do NOT re-add removed subtexts ("Takes 30 seconds..." or "zero spam").
   * **Footer:** Must be enclosed in a floating background shape card (`rounded-[28px] sm:rounded-[36px] bg-white border border-stone-200/90 shadow-sm`) matching the Graphy minimal reference.

3. **PowerShell CLI Syntax Rule (Windows):**
   * This project runs on Windows PowerShell.
   * **NEVER** chain commands with `&&` in PowerShell (it causes syntax/parse errors).
   * **ALWAYS** chain dependent commands with `;` (e.g., `git add . ; git commit -m "..."`).

---

## 2. Directory Architecture & File Responsibilities

```
Portfolio/
├── public/
│   ├── banners/              # Master 3K hero banners (3168x1344)
│   ├── images/               # Agency logo (logo.jpg), branding assets
│   ├── portfolio/            # Sample images and vector graphics
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles, Tailwind base & utility overrides
│   │   ├── layout.tsx        # Root layout, fonts, metadata
│   │   ├── page.tsx          # Main Homepage (Hero, Featured Works, Process, CTA)
│   │   ├── services/page.tsx # Detailed services breakdown page
│   │   ├── our-works/page.tsx# Filterable portfolio & gallery page
│   │   ├── about/page.tsx    # Agency story, mission, metrics
│   │   ├── contact/page.tsx  # Extended contact form & contact details
│   │   └── admin/page.tsx    # Admin dashboard (CRUD portfolio manager)
│   ├── components/
│   │   ├── Navbar.tsx        # Sticky header navigation (responsive)
│   │   ├── Footer.tsx        # Minimal Graphy-style floating card footer
│   │   ├── HeroBannerSlider.tsx # Full-width 3K rotational hero slider
│   │   ├── PortfolioSection.tsx # Filterable portfolio grid
│   │   └── ProjectModal.tsx  # Lightbox preview modal (Image / Video / Web)
│   ├── lib/
│   │   ├── constants.ts      # Agency contact info, WhatsApp number, initial items
│   │   └── supabase.ts       # Supabase client initializer
│   └── types/
│       └── portfolio.ts      # TypeScript interfaces (PortfolioItem, Category, etc.)
├── spec.md                   # Full product & technical specification
├── agent.md                  # This playbook
├── README.md                 # Project README for human developers
├── supabase-schema.sql       # PostgreSQL schema for Supabase
└── package.json              # Project dependencies and npm scripts
```

---

## 3. Coding Standards & Conventions

### 3.1 Next.js App Router Rules
* Every client-interactive component (using `useState`, `useEffect`, or browser APIs like `window.open`) **MUST** start with `'use client';` at line 1.
* Use `next/image` for all raster images. Always provide `alt`, and use `fill` with a parent `relative` container or explicit `width` and `height`.
* Use `next/link` for internal routing (`href="/services"`).
* External links must specify `target="_blank"` and `rel="noopener noreferrer"`.

### 3.2 TypeScript Conventions
* Strict mode is enabled (`"strict": true` in `tsconfig.json`).
* Never use `any` when defining props or state.
* Core data types are centralized in `src/types/portfolio.ts`:
  ```typescript
  export type ServiceCategory = 'graphic-design' | 'video-editing' | 'web-development' | 'digital-marketing';

  export interface PortfolioItem {
    id: string;
    title: string;
    category: ServiceCategory;
    description: string;
    imageUrl: string;
    videoUrl?: string;
    liveDemoUrl?: string;
    tags: string[];
    client?: string;
    createdAt: string;
    featured?: boolean;
  }
  ```

### 3.3 Tailwind CSS Guidelines
* Do NOT invent arbitrary color classes like `bg-[#012345]` unless matching the brand palette.
* Standard palette mapping:
  * Off-white background: `bg-[#FAF8F5]`
  * Border lines: `border-[#E8E2D8]` or `border-stone-200`
  * Text primary: `text-stone-900` or `text-stone-950`
  * Text secondary: `text-stone-600` or `text-stone-500`
  * Brand Blue: `bg-blue-600 hover:bg-blue-700 text-white`
  * Brand Glowing Form: `bg-gradient-to-br from-[#1E40AF] via-[#1D4ED8] to-[#0F1E4A] border-2 border-blue-400/60 shadow-[0_0_50px_rgba(37,99,235,0.45)]`
* Mobile-first responsive prefixes: `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px).

---

## 4. WhatsApp Message Helper Logic

Always import or utilize `buildWhatsAppUrl()` to ensure consistent message formatting and correct country code routing (`+880` for Bangladesh):

```typescript
import { AGENCY_INFO } from '@/lib/constants';

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = (AGENCY_INFO.whatsappNumber || '01304630918').replace(/^0+/, '');
  return `https://wa.me/88${cleanPhone}?text=${encodeURIComponent(
    `Hello SmartRise Studio! ${message}`
  )}`;
}
```

---

## 5. QA Verification Checklist for Agents

When making edits or adding features, execute the following verification steps:
1. **Compilation Check:** Test with `Invoke-WebRequest -Uri "http://localhost:3000"` to confirm HTTP 200 without build or syntax errors.
2. **Visual Verification (Browser Subagent):**
   * Delegate a quick check to the `browser` subagent (`Model: "flash"`).
   * Ensure desktop (`1280px`+) and mobile (`390px`) views do not suffer from horizontal overflow.
   * Confirm the 3K hero banners scale proportionally without clipping.
   * Verify that "Create, Grow, Succeed." is rendered in black font with no background shape box.
   * Verify that the footer is rendered as a rounded floating card.
3. **Admin Verification:**
   * Test `/admin` with local passcode `smartrise2026`.
   * Confirm that adding, editing, or deleting items updates the portfolio state.
4. **Git Hygiene:**
   * Always check `git status`.
   * Commit with clear, conventional commit messages: `feat:`, `fix:`, `style:`, `refactor:`.

---

## 6. Common Pitfalls & Solutions

| Issue | Cause | Solution |
| :--- | :--- | :--- |
| **PowerShell `&&` Error** | The token `&&` is not valid in PowerShell 5.1 | Replace with `;` (e.g., `git add . ; git commit -m "..."`) |
| **Hero Banner Crop** | Hardcoding fixed heights like `h-[600px]` | Use dynamic aspect ratio `aspect-[3168/1344]` with `w-full h-auto` |
| **Duplicate Footers** | Defining an inline `function Footer()` in `page.tsx` | Always import `Footer` from `@/components/Footer` |
| **Supabase Not Configured** | Missing `.env.local` keys | Component must gracefully fall back to `localStorage` and `INITIAL_PORTFOLIO_ITEMS` |
| **Broken WhatsApp Redirect** | Using unencoded query strings | Always encode with `encodeURIComponent(message)` |
