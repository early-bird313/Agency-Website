import React from 'react';
import Navbar from '@/components/Navbar';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import {
  Palette,
  Film,
  Globe,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Layers,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import { AGENCY_INFO } from '@/lib/constants';

export const metadata = {
  title: 'Our Services | SmartRise Studio',
  description:
    'Graphic Design, High-Retention Video Editing, Performance Website Development, and Digital Marketing services built to grow small and medium businesses.',
};

export default function ServicesPage() {
  const buildWhatsAppUrl = (message: string) =>
    `https://wa.me/88${AGENCY_INFO.whatsappNumber.replace(/^0+/, '')}?text=${encodeURIComponent(
      `Hello SmartRise Studio! ${message}`
    )}`;

  const services = [
    {
      id: 'graphic-design',
      number: '01',
      title: 'Graphic Design Solutions',
      icon: Palette,
      tagline: 'Brand Identities, Social Creatives & High-Converting Ad Visuals',
      bestFor: 'Startups, E-Commerce & Local Brands',
      accentBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
      badgeBg: 'bg-blue-50/80 text-blue-700 border-blue-200/60',
      ringHover: 'hover:border-blue-300/80',
      description:
        'We design clean, scroll-stopping visual assets that establish instant credibility, unify your brand look, and improve click-through rates across social media and web.',
      deliverables: [
        'Logo & Complete Visual Identity Systems',
        'Social Media Posts & Carousel Storytelling',
        'Performance Marketing Ad Creatives',
        'Website Hero Banners & Promotional Graphics',
        'Print-Ready Packaging & Brand Collateral',
      ],
      whatsappMsg: 'I am interested in Graphic Design Solutions for my brand.',
    },
    {
      id: 'video-editing',
      number: '02',
      title: 'Video Editing Services',
      icon: Film,
      tagline: 'High-Retention Reels, Shorts & Brand Commercials',
      bestFor: 'Businesses, Agencies & Creators',
      accentBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
      badgeBg: 'bg-indigo-50/80 text-indigo-700 border-indigo-200/60',
      ringHover: 'hover:border-indigo-300/80',
      description:
        'Turn raw clips or product shots into fast-paced, scroll-stopping Reels and promos. We combine 3-second visual hooks, motion graphics, kinetic captions, and crisp sound design to hold viewer attention.',
      deliverables: [
        'Facebook Reels, Instagram Reels & YouTube Shorts',
        'Motion Graphics & Kinetic Typography Explainers',
        'Long-Form YouTube Storytelling & Pacing',
        'Product Promos & Paid Ad Video Variations',
        'Custom Sound Design, SFX & Color Grading',
      ],
      whatsappMsg: 'I would like to discuss Video Editing Services for my content.',
    },
    {
      id: 'web-development',
      number: '03',
      title: 'Website Design & Development',
      icon: Globe,
      tagline: 'Lightning-Fast, Mobile-First Websites Built to Convert',
      bestFor: 'Service Businesses, Stores & Portfolios',
      accentBg: 'bg-sky-50 text-sky-600 border-sky-200/80',
      badgeBg: 'bg-sky-50/80 text-sky-700 border-sky-200/60',
      ringHover: 'hover:border-sky-300/80',
      description:
        'Stop losing buyers in slow inbox replies. We build sleek, mobile-first business websites and landing pages engineered with Next.js and Tailwind CSS for speed, SEO visibility, and 24/7 conversions.',
      deliverables: [
        'Custom Agency, Corporate & Service Websites',
        'High-Converting Landing Pages & Funnels',
        'E-Commerce Storefronts & Product Catalogs',
        'Mobile-First Responsive UI & Clean Architecture',
        'On-Page SEO Setup, Speed Optimization & CMS',
      ],
      whatsappMsg: 'I would like to discuss building a modern website for my business.',
    },
    {
      id: 'digital-marketing',
      number: '04',
      title: 'Digital Marketing & Paid Growth',
      icon: TrendingUp,
      tagline: 'Targeted Ad Campaigns, Pixel Tracking & Full-Funnel Strategy',
      bestFor: 'Growing SMBs Seeking Measurable ROI',
      accentBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      badgeBg: 'bg-emerald-50/80 text-emerald-700 border-emerald-200/60',
      ringHover: 'hover:border-emerald-300/80',
      description:
        'Random boosting wastes budget. We connect your ad creatives, Reels, and website into a tracked growth system—targeting warm and cold audiences to generate qualified leads and consistent sales.',
      deliverables: [
        'Facebook & Instagram Paid Ad Campaign Setup',
        'Meta Pixel & Conversion Tracking Integration',
        'Audience Research & Retargeting Funnels',
        'Organic Reels & Content Calendar Strategy',
        'Monthly Performance Audits & Ad Optimization',
      ],
      whatsappMsg: 'I am interested in Digital Marketing & Ad Campaigns for my business.',
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Free Brand Audit',
      desc: 'We review your current page, visuals, or website to pinpoint exactly where you are losing customers.',
    },
    {
      step: '02',
      title: 'Custom Roadmap',
      desc: 'You get a clear, tailored plan covering design direction, content formats, timeline, and deliverables.',
    },
    {
      step: '03',
      title: 'Craft & Iterate',
      desc: 'Our team designs, edits, and builds your assets with fast turnaround and transparent milestone reviews.',
    },
    {
      step: '04',
      title: 'Launch & Scale',
      desc: 'We deploy your upgraded creatives, website, or campaigns and optimize continuously for real growth.',
    },
  ];

  const faqs = [
    {
      q: 'Can I combine multiple services into one monthly package?',
      a: 'Yes. Most of our small and medium business clients bundle Graphic Design, Reels Video Editing, Website Design, and Digital Marketing together so every channel stays visually consistent and cost-effective.',
    },
    {
      q: 'Do you work with international clients as well as local businesses?',
      a: 'Absolutely. We partner with small and medium businesses across the USA, UK, and Bangladesh—adapting copy, visual tone, and campaign timing to your exact target market.',
    },
    {
      q: 'What do I get in the Free 5-Minute Brand Audit?',
      a: 'Send us your Facebook page or website link on WhatsApp, and we will share 3 actionable improvements you can make right away to boost trust, retention, and conversions.',
    },
    {
      q: 'How quickly can we get started after reaching out?',
      a: 'Once we align on your goals on WhatsApp, we can kick off onboarding and share initial concepts or structure within 24 to 48 hours.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pb-14 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200/70">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SmartRise Studio Services</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-stone-900 tracking-tight leading-[1.12] mt-5">
                Everything Your Brand Needs to{' '}
                <span className="text-blue-600">Stand Out &amp; Scale</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
                Stop juggling separate freelancers. We unite graphic design, high-retention video
                editing, fast websites, and targeted marketing under one roof.
              </p>

              {/* Quick-Jump Service Pills */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
                {services.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <a
                      key={svc.id}
                      href={`#${svc.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8E2D8] text-xs sm:text-sm font-semibold text-stone-700 hover:border-blue-400 hover:text-blue-600 hover:shadow-xs transition-all"
                    >
                      <Icon className="w-3.5 h-3.5 text-blue-600" />
                      <span>{svc.title.replace(' Solutions', '').replace(' Services', '')}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Trust Pillars Strip */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <div className="bg-white/90 border border-[#E8E2D8] rounded-2xl px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">One-Stop Creative Team</p>
                  <p className="text-xs text-stone-500">Design, video, web &amp; ads aligned</p>
                </div>
              </div>

              <div className="bg-white/90 border border-[#E8E2D8] rounded-2xl px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">Built for Conversion</p>
                  <p className="text-xs text-stone-500">Engineered for retention &amp; ROI</p>
                </div>
              </div>

              <div className="bg-white/90 border border-[#E8E2D8] rounded-2xl px-5 py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">Global &amp; Local Ready</p>
                  <p className="text-xs text-stone-500">Serving USA, UK &amp; Bangladesh SMBs</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Service Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="space-y-8">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <article
                  key={svc.id}
                  id={svc.id}
                  className={`scroll-mt-28 bg-white rounded-3xl border border-[#E8E2D8] ${svc.ringHover} p-7 sm:p-10 lg:p-12 shadow-xs hover:shadow-xl transition-all duration-300`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Column: Service Overview */}
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3 mb-6">
                        <div
                          className={`w-13 h-13 rounded-2xl flex items-center justify-center border ${svc.accentBg}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-extrabold uppercase tracking-widest text-stone-400">
                          Service {svc.number}
                        </span>
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full border ${svc.badgeBg}`}
                        >
                          Best for: {svc.bestFor}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                        {svc.title}
                      </h2>
                      <p className="text-sm sm:text-base font-semibold text-blue-600 mt-1.5 mb-4">
                        {svc.tagline}
                      </p>
                      <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-7 max-w-xl">
                        {svc.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={buildWhatsAppUrl(svc.whatsappMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all active:scale-95 shadow-xs"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Discuss on WhatsApp</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>

                        <a
                          href={buildWhatsAppUrl(
                            `I would like a free 5-minute audit related to ${svc.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-[#FAF8F5] hover:bg-stone-100 text-stone-800 border border-[#E8E2D8] font-semibold text-sm px-5 py-3 rounded-full transition-all"
                        >
                          <span>Request Free Audit</span>
                        </a>
                      </div>
                    </div>

                    {/* Right Column: Deliverables Checklist */}
                    <div className="lg:col-span-5 w-full bg-[#FAF8F5] p-6 sm:p-7 rounded-2xl border border-[#E8E2D8]/90">
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E8E2D8]">
                        <h3 className="font-bold text-stone-900 text-xs uppercase tracking-widest">
                          What&apos;s Included
                        </h3>
                        <span className="text-xs font-bold text-blue-600">
                          {svc.deliverables.length} Core Deliverables
                        </span>
                      </div>
                      <ul className="space-y-3.5">
                        {svc.deliverables.map((item, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2.5 text-sm text-stone-700 leading-snug"
                          >
                            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* All-in-One Growth System Banner (Dark Midnight Navy Brand Accent) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B132B] text-white p-8 sm:p-12 lg:p-14 border border-blue-900/60 shadow-lg">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300 bg-blue-950/90 border border-blue-700/60 px-3.5 py-1.5 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Full-Funnel Agency Bundle</span>
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-4 leading-tight">
                  Need Graphics, Reels, a Website &amp; Ads Working Together?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Get a complete SmartRise Growth System tailored to your business goals—and start
                  with a free 5-minute audit of your current page or website.
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    'Hi! I want a free 5-minute brand audit and details about your All-in-One Growth Package.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base px-7 py-4 rounded-full transition-all active:scale-95 shadow-md"
                >
                  <span>Claim Your Free Brand Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How We Work — 4-Step Process */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Our Process
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-2">
              Simple, Transparent Execution
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-[#E8E2D8] p-6 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B132B] text-white font-extrabold text-sm mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section (Native details accordion — keeps Server Component metadata intact) */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-white rounded-2xl border border-[#E8E2D8] open:border-blue-300 transition-all"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-bold text-stone-900 text-sm sm:text-base">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-stone-400 group-open:rotate-180 group-open:text-blue-600 transition-transform shrink-0" />
                </summary>
                <div className="px-6 pb-5 text-sm text-stone-600 leading-relaxed border-t border-[#E8E2D8]/60 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
