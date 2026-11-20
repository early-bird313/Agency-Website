'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroBannerSlider from '@/components/HeroBannerSlider';
import {
  Palette,
  Film,
  Globe,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Play,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  X,
  Star,
  Zap,
  ShieldCheck,
  Layers,
  Send,
  ExternalLink,
} from 'lucide-react';
import { AGENCY_INFO } from '@/lib/constants';

// ============================================================================
// AGENCY CONFIGURATION
// ============================================================================
const AGENCY = {
  name: AGENCY_INFO.name || 'SmartRise Studio',
  tagline: 'CREATE • GROW • SUCCEED',
  whatsappNumber: AGENCY_INFO.whatsappNumber || '01304630918',
  displayPhone: '+880 1304-630918',
  email: AGENCY_INFO.email || 'smartrisestudio@gmail.com',
  facebookUrl: AGENCY_INFO.facebookPage || 'https://www.facebook.com/SmartRiseStudioo/',
  location: 'Serving USA, UK & Bangladesh',
};

const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/88${AGENCY.whatsappNumber.replace(/^0+/, '')}?text=${encodeURIComponent(
    `Hello SmartRise Studio! ${message}`
  )}`;

// ============================================================================
// SECTION 1: TRUST & CAPABILITIES BAR (Directly under Hero Banner)
// ============================================================================
function TrustStrip() {
  const highlights = [
    { icon: Layers, title: '4-in-1 Creative Team', sub: 'Design, Reels, Web & Ads' },
    { icon: Zap, title: 'Built for Conversions', sub: 'Focused on ROI, not vanity' },
    { icon: ShieldCheck, title: 'USA, UK & BD Ready', sub: 'Global standards, fast delivery' },
    { icon: Sparkles, title: 'Free 5-Min Audit', sub: 'Actionable review before you pay' },
  ];

  return (
    <section className="border-b border-[#E8E2D8] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">{item.title}</p>
                  <p className="text-xs text-stone-500">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 2: UPGRADED "OUR WORKS" (PortfolioSection)
// ============================================================================
interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: 'Graphic Design' | 'Video Editing' | 'Website Design' | 'Digital Marketing';
  metric: string;
  summary: string;
  deliverables: string[];
  theme: 'navy' | 'blue' | 'slate' | 'emerald';
}

const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Modern Apparel E-Commerce Storefront',
    client: 'UrbanThread Co. (UK)',
    category: 'Website Design',
    metric: '98 PageSpeed • +42% Checkout Rate',
    summary:
      'Redesigned a slow mobile storefront into a fast Next.js shopping experience with streamlined checkout and Meta Pixel event tracking.',
    deliverables: ['Custom Next.js UI', 'Mobile-First Checkout', 'SEO & Pixel Setup'],
    theme: 'navy',
  },
  {
    id: 'p2',
    title: 'High-Retention Editorial Reels Campaign',
    client: 'Apex Fitness Studio (USA)',
    category: 'Video Editing',
    metric: '3.4x Watch Time • 180K Organic Views',
    summary:
      'Produced a 12-video Reels series using 3-second visual hooks, kinetic typography, and crisp SFX to drive local gym memberships.',
    deliverables: ['12 Short-Form Reels', 'Custom Sound Design', 'Hook & Script Pacing'],
    theme: 'blue',
  },
  {
    id: 'p3',
    title: 'Complete Brand Identity & Ad Kit',
    client: 'Roast & Bean Cafe (BD)',
    category: 'Graphic Design',
    metric: '+68% Ad Click-Through Rate',
    summary:
      'Built a cohesive visual system including logo refresh, menu boards, carousel templates, and scroll-stopping Facebook ad creatives.',
    deliverables: ['Brand Guidelines', '15 Social Templates', 'Paid Ad Creatives'],
    theme: 'slate',
  },
  {
    id: 'p4',
    title: 'Full-Funnel Lead Generation System',
    client: 'PrimeCare Dental Clinic (UK)',
    category: 'Digital Marketing',
    metric: '4.6x ROAS • 95+ Monthly Bookings',
    summary:
      'Connected targeted Meta ad campaigns with a dedicated appointment landing page and automated retargeting for warm visitors.',
    deliverables: ['Meta Ads Management', 'Retargeting Funnel', 'Conversion Landing Page'],
    theme: 'emerald',
  },
  {
    id: 'p5',
    title: 'SaaS Product Launch Motion Reel',
    client: 'FlowDesk App (USA)',
    category: 'Video Editing',
    metric: '52% Avg. Retention Rate',
    summary:
      'Clean UI motion graphics explainer highlighting product features in 30 seconds for paid social and homepage hero placement.',
    deliverables: ['30s UI Motion Video', '16:9 & 9:16 Formats', 'Voiceover Sync'],
    theme: 'navy',
  },
  {
    id: 'p6',
    title: 'Corporate Service Website & Portfolio',
    client: 'BuildRight Renovations (USA)',
    category: 'Website Design',
    metric: '2.8x More Quote Requests',
    summary:
      'Replaced an outdated brochure site with a clean, trust-focused website featuring before/after project galleries and instant WhatsApp booking.',
    deliverables: ['Responsive Web Design', 'Lead Capture Forms', 'Local SEO Structure'],
    theme: 'blue',
  },
];

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  if (project.category === 'Website Design') {
    return (
      <div className="relative h-52 w-full bg-[#0B132B] p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          <div className="ml-2 h-3.5 w-32 rounded-full bg-white/10" />
        </div>
        <div className="mt-3 bg-white rounded-xl p-4 shadow-lg transform group-hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-center justify-between mb-2.5">
            <div className="h-2.5 w-20 bg-blue-600 rounded-full" />
            <div className="h-5 w-16 bg-[#0B132B] rounded-full" />
          </div>
          <div className="h-3 w-3/4 bg-stone-900 rounded mb-1.5" />
          <div className="h-2 w-1/2 bg-stone-300 rounded mb-3" />
          <div className="grid grid-cols-3 gap-2">
            <div className="h-10 rounded-lg bg-blue-50 border border-blue-100" />
            <div className="h-10 rounded-lg bg-stone-100" />
            <div className="h-10 rounded-lg bg-stone-100" />
          </div>
        </div>
      </div>
    );
  }

  if (project.category === 'Video Editing') {
    return (
      <div className="relative h-52 w-full bg-gradient-to-br from-[#0B132B] via-[#13224A] to-[#1D4ED8] p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300 bg-white/10 px-2.5 py-1 rounded-full">
            9:16 Reel • 60 FPS
          </span>
          <span className="w-9 h-9 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
            <Play className="w-4 h-4 fill-blue-600 ml-0.5" />
          </span>
        </div>
        <div className="space-y-1.5 bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-white/10">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-1/3 rounded bg-sky-400" />
            <div className="h-2.5 w-1/2 rounded bg-blue-500" />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-1/2 rounded bg-indigo-400" />
            <div className="h-2.5 w-1/3 rounded bg-white/70" />
          </div>
          <div className="h-2 w-full rounded bg-white/15" />
        </div>
      </div>
    );
  }

  if (project.category === 'Graphic Design') {
    return (
      <div className="relative h-52 w-full bg-[#111A36] p-5 flex items-center justify-center overflow-hidden">
        <div className="grid grid-cols-2 gap-3 w-full max-w-[260px] transform group-hover:scale-105 transition-transform duration-300">
          <div className="bg-white rounded-xl p-3 shadow-md">
            <div className="w-7 h-7 rounded-lg bg-blue-600 mb-2 flex items-center justify-center text-white text-xs font-black">
              Aa
            </div>
            <div className="h-2 w-14 bg-stone-800 rounded mb-1" />
            <div className="h-1.5 w-10 bg-stone-300 rounded" />
          </div>
          <div className="bg-blue-600 rounded-xl p-3 shadow-md text-white flex flex-col justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-200">
              Brand Kit
            </span>
            <div className="flex gap-1.5 mt-4">
              <span className="w-4 h-4 rounded-full bg-white" />
              <span className="w-4 h-4 rounded-full bg-sky-300" />
              <span className="w-4 h-4 rounded-full bg-[#0B132B]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full bg-[#0B132B] p-5 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full">
          Live Campaign ROI
        </span>
        <TrendingUp className="w-4 h-4 text-emerald-400" />
      </div>
      <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
        <div className="flex items-end gap-2 h-16">
          {[32, 48, 42, 65, 78, 95].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-md transition-all duration-300 ${
                i === 5 ? 'bg-blue-500 group-hover:bg-sky-400' : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PortfolioHomeSection() {
  const categories = [
    'All',
    'Graphic Design',
    'Video Editing',
    'Website Design',
    'Digital Marketing',
  ] as const;

  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Listen for filter-portfolio events dispatched from the Hero Banner CTA buttons
  useEffect(() => {
    const handleFilterEvent = (e: any) => {
      const cat = e.detail?.category;
      if (cat) {
        if (cat === 'graphic-design') setActiveCategory('Graphic Design');
        else if (cat === 'video-editing') setActiveCategory('Video Editing');
        else if (cat === 'web-development') setActiveCategory('Website Design');
        else if (cat === 'digital-marketing') setActiveCategory('Digital Marketing');
        else setActiveCategory('All');

        setTimeout(() => {
          const el = document.getElementById('our-works') || document.getElementById('works');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 50);
      }
    };

    window.addEventListener('filter-portfolio', handleFilterEvent);
    return () => window.removeEventListener('filter-portfolio', handleFilterEvent);
  }, []);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="our-works" className="py-20 sm:py-24 bg-[#FAF8F5] scroll-mt-20">
      <div id="works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Selected Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-2">
              Our Recent Works
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Clean design, scroll-stopping Reels, and fast websites built to deliver measurable
              growth for small and medium businesses.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#0B132B] text-white shadow-sm'
                      : 'bg-white text-stone-600 border border-[#E8E2D8] hover:border-blue-400 hover:text-blue-600'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-white rounded-3xl border border-[#E8E2D8] hover:border-blue-300 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <ProjectVisualPreview project={project} />

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                    {project.category}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    {project.metric.split('•')[0].trim()}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-stone-900 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-stone-400 mt-0.5 mb-3">{project.client}</p>
                <p className="text-sm text-stone-600 leading-relaxed line-clamp-2 mb-5">
                  {project.summary}
                </p>

                <div className="mt-auto pt-4 border-t border-[#E8E2D8]/80 flex items-center justify-between text-xs font-bold text-stone-800">
                  <span>View Case Details</span>
                  <ArrowUpRight className="w-4 h-4 text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Portfolio CTA */}
        <div className="mt-12 text-center">
          <a
            href={buildWhatsAppUrl('Hi! Can you share more portfolio samples relevant to my business?')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-900 border border-[#E8E2D8] hover:border-blue-400 font-semibold text-sm px-6 py-3.5 rounded-full transition-all shadow-sm"
          >
            <span>Request Industry-Specific Samples on WhatsApp</span>
            <ArrowRight className="w-4 h-4 text-blue-600" />
          </a>
        </div>
      </div>

      {/* Quick Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden border border-[#E8E2D8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <ProjectVisualPreview project={selectedProject} />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {selectedProject.category} • {selectedProject.client}
              </span>
              <h3 className="text-2xl font-extrabold text-stone-900 mt-1">
                {selectedProject.title}
              </h3>
              <p className="mt-2 inline-block text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full">
                Result: {selectedProject.metric}
              </p>
              <p className="mt-4 text-sm text-stone-600 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                  Key Deliverables
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.deliverables.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-semibold text-stone-700 bg-[#FAF8F5] border border-[#E8E2D8] px-3 py-1.5 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `I saw your "${selectedProject.title}" project and want something similar for my business.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 rounded-full transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Build Something Similar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ============================================================================
// SECTION 3: CORE SERVICES OVERVIEW (Clean 4-Card Grid)
// ============================================================================
function ServicesOverview() {
  const services = [
    {
      icon: Palette,
      title: 'Graphic Design',
      desc: 'Brand identities, social media carousels, and high-converting ad creatives that build instant trust.',
      href: '/services#graphic-design',
    },
    {
      icon: Film,
      title: 'Video Editing',
      desc: 'Fast-paced Reels, Shorts, and motion graphics engineered with 3-second hooks to stop the scroll.',
      href: '/services#video-editing',
    },
    {
      icon: Globe,
      title: 'Website Design',
      desc: 'Mobile-first, lightning-fast business websites and landing pages built to capture 24/7 sales.',
      href: '/services#web-development',
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      desc: 'Data-driven Meta ad campaigns, Pixel retargeting, and full-funnel strategies focused on real ROI.',
      href: '/services#digital-marketing',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white border-y border-[#E8E2D8] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-2">
              All Your Digital Needs Under One Roof
            </h2>
          </div>
          <a
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div
                key={idx}
                className="group bg-[#FAF8F5] hover:bg-white rounded-3xl p-7 border border-[#E8E2D8] hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#E8E2D8] group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 text-blue-600 flex items-center justify-center transition-colors mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-stone-900 mb-2">{svc.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-6 flex-1">{svc.desc}</p>
                <a
                  href={svc.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-800 group-hover:text-blue-600 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4: THE SMARTRISE SYSTEM (Midnight Navy Brand Contrast Section)
// ============================================================================
function WhySmartRiseSection() {
  const randomPoints = [
    'Generic static flyers that viewers scroll right past',
    'Slow or missing website causing lost leads in DMs',
    'Boosting posts blindly with zero Pixel retargeting',
    'Juggling 3–4 disconnected freelancers every month',
  ];

  const smartRisePoints = [
    'Scroll-stopping Reels & cohesive brand visuals',
    'Fast, mobile-first website capturing orders 24/7',
    'Tracked Meta ad funnels engineered for real ROI',
    'One dedicated creative & marketing growth partner',
  ];

  return (
    <section id="system" className="py-20 sm:py-24 bg-[#0B132B] text-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300 bg-blue-950 border border-blue-800/80 px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Why SmartRise Studio</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4">
            Posting Is Not Enough.{' '}
            <span className="text-sky-400">You Need a Growth System.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Most small businesses waste ad budget because their creatives, website, and ads don’t
            work together. We fix the entire chain.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Random Posting Card */}
          <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-300 mb-2">
              The Old Way
            </p>
            <h3 className="text-xl font-bold text-white mb-6">Random Posting &amp; Boosting</h3>
            <ul className="space-y-4">
              {randomPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* SmartRise System Card */}
          <div className="rounded-3xl bg-gradient-to-br from-blue-600/25 to-blue-950/60 border border-blue-500/60 p-7 sm:p-9 shadow-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-sky-300 mb-2">
              The SmartRise Way
            </p>
            <h3 className="text-xl font-bold text-white mb-6">Complete SmartRise System</h3>
            <ul className="space-y-4">
              {smartRisePoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-100 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 5: HOW WE WORK (4-Step Process) + CLIENT VOICES
// ============================================================================
function ProcessAndTestimonials() {
  const steps = [
    {
      num: '01',
      title: 'Free 5-Min Audit',
      desc: 'We review your current social page or website and identify quick wins.',
    },
    {
      num: '02',
      title: 'Tailored Strategy',
      desc: 'Clear roadmap for your visuals, Reels, web pages, and ad campaigns.',
    },
    {
      num: '03',
      title: 'Fast Production',
      desc: 'We design, edit, and develop your assets with transparent updates.',
    },
    {
      num: '04',
      title: 'Launch & Scale',
      desc: 'Publish high-converting assets and optimize continuously for ROI.',
    },
  ];

  const testimonials = [
    {
      quote:
        'SmartRise redesigned our landing page and edited 10 product Reels. Within the first month our ad cost dropped and website inquiries doubled.',
      name: 'Daniel Brooks',
      role: 'Founder, Brooks Home Services (USA)',
    },
    {
      quote:
        'Finally an agency that understands both clean design and actual business conversions. Fast communication and zero fluff.',
      name: 'Sarah Jenkins',
      role: 'Director, UrbanThread Co. (UK)',
    },
    {
      quote:
        'আগে শুধু বুস্ট করেই টাকা নষ্ট হতো। স্মার্ট রাইজ স্টুডিও আমাদের ব্র্যান্ডিং, রিলস আর ওয়েবসাইট একসাথে সেটআপ করার পর অর্ডার অনেক বেড়েছে।',
      name: 'Tanvir Ahmed',
      role: 'Owner, Roast & Bean (Bangladesh)',
    },
  ];

  return (
    <section id="process" className="py-20 sm:py-24 bg-[#FAF8F5] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Process */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-2">
            From Idea to Measurable Growth
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {steps.map((st) => (
            <div
              key={st.num}
              className="bg-white rounded-2xl border border-[#E8E2D8] p-6 hover:border-blue-300 transition-all"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B132B] text-white font-extrabold text-sm mb-4">
                {st.num}
              </span>
              <h3 className="text-base font-bold text-stone-900 mb-1.5">{st.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            Client Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-2">
            Trusted by Growing Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl border border-[#E8E2D8] p-7 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E8E2D8]/70">
                <p className="text-sm font-bold text-stone-900">{t.name}</p>
                <p className="text-xs text-stone-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 6: UPGRADED CONTACT & FREE AUDIT SECTION
// ============================================================================
function ContactAuditSection() {
  const [name, setName] = useState('');
  const [service, setService] = useState('All-in-One Growth Package');
  const [link, setLink] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi! My name is ${name || 'a business owner'}. I'm interested in ${service}.${
      link ? ` Here is my page/website: ${link}` : ''
    }`;
    setSubmitted(true);
    if (typeof window !== 'undefined') {
      window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="contact" className="py-20 bg-white border-t border-[#E8E2D8] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF8F5] rounded-3xl border border-[#E8E2D8] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Info */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200/70 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free 5-Minute Brand Audit</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-4 leading-tight">
              Ready to Upgrade Your Brand Online?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              Share your Facebook page or website link and we’ll send you 3 actionable ways to
              improve your visuals, retention, and sales—completely free.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={buildWhatsAppUrl('Hello! I would like to discuss my business growth.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-sm font-semibold text-stone-800 hover:text-blue-600 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-blue-600">
                  <Phone className="w-4 h-4" />
                </span>
                <span>WhatsApp / Call: {AGENCY.displayPhone}</span>
              </a>

              <a
                href={`mailto:${AGENCY.email}`}
                className="flex items-center gap-3.5 text-sm font-semibold text-stone-800 hover:text-blue-600 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-blue-600">
                  <Mail className="w-4 h-4" />
                </span>
                <span>{AGENCY.email}</span>
              </a>

              <div className="flex items-center gap-3.5 text-sm font-semibold text-stone-600">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-blue-600">
                  <MapPin className="w-4 h-4" />
                </span>
                <span>{AGENCY.location}</span>
              </div>
            </div>
          </div>

          {/* Right Quick Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E8E2D8] p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-extrabold text-stone-900 mb-1">
              Request Your Free Audit
            </h3>
            <p className="text-xs text-stone-500 mb-5">
              Takes 30 seconds — opens directly in WhatsApp for a fast reply.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Alex Morgan"
                  className="w-full rounded-xl border border-[#E8E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Service Needed
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-[#E8E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-blue-500"
                >
                  <option>All-in-One Growth Package</option>
                  <option>Graphic Design Solutions</option>
                  <option>Video Editing &amp; Reels</option>
                  <option>Website Design &amp; Development</option>
                  <option>Digital Marketing &amp; Ads</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Facebook Page or Website Link (Optional)
                </label>
                <input
                  type="text"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-[#E8E2D8] bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3.5 rounded-full transition-all active:scale-95 shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Send &amp; Chat on WhatsApp</span>
              </button>

              {submitted && (
                <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-center">
                  WhatsApp chat opened! We typically reply within 15 minutes.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 7: PROFESSIONAL AGENCY FOOTER (Midnight Navy Brand Contrast)
// ============================================================================
function AgencyFooter() {
  return (
    <footer className="bg-[#0B132B] text-slate-300 border-t border-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Bio */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center">
                SR
              </span>
              <span className="font-extrabold text-lg text-white tracking-tight">
                {AGENCY.name}
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Helping small and medium businesses grow online with high-converting graphic design,
              scroll-stopping video Reels, fast websites, and targeted digital marketing.
            </p>
            <p className="mt-4 text-xs font-bold tracking-[0.2em] text-sky-400">
              {AGENCY.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#our-works" className="hover:text-sky-400 transition-colors">
                  Our Works
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-sky-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#system" className="hover:text-sky-400 transition-colors">
                  Why SmartRise
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-sky-400 transition-colors">
                  Free Brand Audit
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>WhatsApp: {AGENCY.displayPhone}</li>
              <li>Email: {AGENCY.email}</li>
              <li>
                <a
                  href={AGENCY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-semibold mt-1"
                >
                  <span>Visit Facebook Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {AGENCY.name}. All rights reserved.
          </p>
          <p>Your Growth, Our Mission.</p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// MAIN HOMEPAGE COMPONENT
// ============================================================================
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900">
      {/* Existing Header Navigation & Full-Width Edge-to-Edge Hero Banner */}
      <Navbar />
      
      <main className="flex-1">
        <HeroBannerSlider />

        {/* Upgraded Agency Homepage Flow Below Banner */}
        <TrustStrip />
        <PortfolioHomeSection />
        <ServicesOverview />
        <WhySmartRiseSection />
        <ProcessAndTestimonials />
        <ContactAuditSection />
      </main>

      {/* Upgraded Footer */}
      <AgencyFooter />
    </div>
  );
}
