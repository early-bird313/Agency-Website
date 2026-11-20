'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import HeroBannerSlider from '@/components/HeroBannerSlider';
import {
  Palette,
  Film,
  Globe,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Play,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  X,
  XCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Star,
  Zap,
  ShieldCheck,
  Layers,
  Send,
  ExternalLink,
} from 'lucide-react';
import { AGENCY_INFO } from '@/lib/constants';

// ============================================================================
// AGENCY CONFIGURATION & WHATSAPP HELPER
// ============================================================================
const AGENCY = {
  name: AGENCY_INFO.name || 'SmartRise Studio',
  whatsappNumber: AGENCY_INFO.whatsappNumber || '01304630918',
  displayPhone: '+880 1304-630918',
  email: AGENCY_INFO.email || 'smartrisestudio@gmail.com',
  location: 'Serving USA, UK & Bangladesh',
  tagline: 'CREATE • GROW • SUCCEED',
  facebookUrl: AGENCY_INFO.facebookPage || 'https://www.facebook.com/SmartRiseStudioo/',
};

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/88${AGENCY.whatsappNumber.replace(/^0+/, '')}?text=${encodeURIComponent(
    `Hello SmartRise Studio! ${message}`
  )}`;
}

// ============================================================================
// SECTION 1: TRUST & CAPABILITIES STRIP
// ============================================================================
function TrustStrip() {
  const pillars = [
    { icon: Layers, title: 'One-Stop Studio', desc: 'Design, video, web & ads aligned' },
    { icon: Zap, title: '3-Second Hooks', desc: 'Built for scroll-stopping retention' },
    { icon: ShieldCheck, title: 'Conversion Focused', desc: 'Engineered for measurable ROI' },
    { icon: Globe, title: 'Global & Local', desc: 'Serving USA, UK & BD businesses' },
  ];

  return (
    <section className="bg-white border-b border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">{item.title}</p>
                  <p className="text-xs text-stone-500">{item.desc}</p>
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
// SECTION 2: UPGRADED "FEATURED WORKS" (VISERX STACKED CARDS + REAL MEDIA)
// ============================================================================
interface FeaturedWorkItem {
  id: string;
  category: 'Graphic Design' | 'Video Editing' | 'Website Design' | 'Digital Marketing';
  title: string;
  client: string;
  summary: string;
  stats: { value: string; label: string }[];
  deliverables: string[];
  cardBg: string;
  peekBg: string;
  sampleType: 'image' | 'video' | 'website' | 'marketing';
  sampleImage?: string;
  sampleVideoUrl?: string;
  sampleWebUrl?: string;
}

const FEATURED_WORKS: FeaturedWorkItem[] = [
  {
    id: 'work-graphic',
    category: 'Graphic Design',
    title: 'Roast & Bean Brand Identity & Social Kit',
    client: 'Roast & Bean Cafe (BD)',
    summary:
      'From generic flyers to high-converting social media creatives and packaging visuals that build instant customer credibility and boost ad click-through rates.',
    stats: [
      { value: '+68%', label: 'Ad Click-Through' },
      { value: '3.2x', label: 'Social Engagement' },
    ],
    deliverables: ['Brand Identity System', '15 Carousel & Ad Creatives', 'Packaging & Print Visuals'],
    cardBg: 'bg-[#8FB8FA]',
    peekBg: 'bg-[#A6C7FC]',
    sampleType: 'image',
    sampleImage: '/portfolio/post-1.jpg',
  },
  {
    id: 'work-video',
    category: 'Video Editing',
    title: 'Apex High-Retention Reels & Shorts',
    client: 'Apex Fitness Studio (USA)',
    summary:
      'Fast-paced 3-second visual hooks, kinetic typography, dynamic SFX, and color grading that turned raw smartphone footage into viral organic sales leads.',
    stats: [
      { value: '3.4x', label: 'Avg. Watch Time' },
      { value: '180K+', label: 'Organic Views' },
    ],
    deliverables: ['12 Editorial Reels (9:16)', 'Custom Sound Design & SFX', 'Hook & Retention Pacing'],
    cardBg: 'bg-[#84B1F9]',
    peekBg: 'bg-[#9DC1FB]',
    sampleType: 'video',
    sampleImage: '/banners/banner-video.jpg',
    sampleVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1',
  },
  {
    id: 'work-web',
    category: 'Website Design',
    title: 'UrbanThread Modern E-Commerce Storefront',
    client: 'UrbanThread Co. (UK)',
    summary:
      'Redesigned a slow mobile store into a lightning-fast, high-converting Next.js website with streamlined checkout, mobile-first UX, and Meta Pixel tracking.',
    stats: [
      { value: '98/100', label: 'Google PageSpeed' },
      { value: '+42%', label: 'Checkout Conversion' },
    ],
    deliverables: ['Custom Next.js Storefront', 'Mobile-First Checkout Flow', 'SEO & Analytics Integration'],
    cardBg: 'bg-[#7BA9F8]',
    peekBg: 'bg-[#94BBFA]',
    sampleType: 'website',
    sampleImage: '/portfolio/web-1.svg',
    sampleWebUrl: 'https://example.com',
  },
  {
    id: 'work-marketing',
    category: 'Digital Marketing',
    title: 'PrimeCare Full-Funnel Growth System',
    client: 'PrimeCare Dental Clinic (UK)',
    summary:
      'Connected high-converting ad creatives with a dedicated booking landing page and Pixel retargeting funnels to generate consistent, qualified appointments.',
    stats: [
      { value: '4.6x', label: 'Campaign ROAS' },
      { value: '95+', label: 'Monthly Bookings' },
    ],
    deliverables: ['Meta Ads Management', 'Pixel Retargeting Setup', 'Conversion Landing Page'],
    cardBg: 'bg-[#73A3F7]',
    peekBg: 'bg-[#8DB6FA]',
    sampleType: 'marketing',
    sampleImage: '/banners/banner-main.jpg',
  },
];

function FeaturedWorkVisual({
  work,
  onPlayVideo,
  onOpenImage,
}: {
  work: FeaturedWorkItem;
  onPlayVideo: (url: string) => void;
  onOpenImage: (url: string) => void;
}) {
  // 1. VIDEO EDITING SAMPLE WITH PLAY BUTTON
  if (work.sampleType === 'video') {
    return (
      <div
        onClick={() => {
          if (work.sampleVideoUrl) onPlayVideo(work.sampleVideoUrl);
        }}
        className="relative w-full h-[270px] sm:h-[330px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/40 cursor-pointer group/vid select-none bg-stone-950"
      >
        {/* Real Video Thumbnail Image */}
        <Image
          src={work.sampleImage || '/banners/banner-video.jpg'}
          alt={work.title}
          fill
          className="object-cover object-center group-hover/vid:scale-105 transition-transform duration-500"
        />

        {/* Ambient Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 group-hover/vid:via-black/20 transition-colors" />

        {/* Top Badges */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-200 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span>9:16 Reel • 60 FPS</span>
          </span>
          <span className="text-[11px] font-bold text-white bg-blue-600/90 backdrop-blur-md px-2.5 py-1 rounded-full shadow-sm">
            0:45 Video
          </span>
        </div>

        {/* Center Prominent Play Button */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <div className="relative flex items-center justify-center">
            {/* Pulsing glow ring */}
            <div className="absolute w-20 h-20 rounded-full bg-blue-500/30 animate-ping group-hover/vid:bg-blue-400/40" />
            {/* Play Circle Button */}
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-2xl group-hover/vid:scale-110 transition-transform duration-300 border-2 border-white/80">
              <Play className="w-7 h-7 fill-white ml-1" />
            </div>
          </div>
          <span className="mt-3.5 text-xs font-bold uppercase tracking-widest text-white drop-shadow-md bg-black/50 px-3 py-1 rounded-full border border-white/15">
            Click to Play Video
          </span>
        </div>

        {/* Bottom Audio/Hook Scrubber Preview */}
        <div className="absolute bottom-4 inset-x-4 z-10 bg-black/55 backdrop-blur-md rounded-xl p-2.5 border border-white/15">
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-300 mb-1.5">
            <span className="text-sky-300 font-bold">0:00 Visual Hook</span>
            <span>Retention Peak 84%</span>
          </div>
          <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-gradient-to-r from-sky-400 to-blue-500 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  // 2. GRAPHIC DESIGN SAMPLE WITH PHOTO SHOWCASE
  if (work.sampleType === 'image') {
    return (
      <div
        onClick={() => {
          if (work.sampleImage) onOpenImage(work.sampleImage);
        }}
        className="relative w-full h-[270px] sm:h-[330px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/40 cursor-pointer group/img select-none bg-stone-900"
      >
        {/* Real Graphic Design Sample Artwork */}
        <Image
          src={work.sampleImage || '/portfolio/post-1.jpg'}
          alt={work.title}
          fill
          className="object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
        />

        {/* Ambient Edge Shadow */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 group-hover/img:from-black/70 transition-colors" />

        {/* Top Floating Badge */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-200 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
            <Palette className="w-3.5 h-3.5 text-sky-400" />
            <span>Brand Creative Sample</span>
          </span>
          <span className="text-[11px] font-bold text-white bg-blue-600/90 backdrop-blur-md px-2.5 py-1 rounded-full">
            HD Poster
          </span>
        </div>

        {/* Center Hover Magnifier Hint */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
          <div className="bg-black/70 backdrop-blur-md text-white px-4 py-2 rounded-full border border-white/20 text-xs font-bold flex items-center gap-2 shadow-lg">
            <span>View Full Artwork</span>
            <ExternalLink className="w-3.5 h-3.5 text-sky-300" />
          </div>
        </div>

        {/* Bottom Deliverable Strip */}
        <div className="absolute bottom-4 inset-x-4 z-10 bg-black/60 backdrop-blur-md rounded-xl p-3 border border-white/15 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-white">Social Media Ad Creative</p>
            <p className="text-[10px] text-slate-300">Custom Typography &amp; Brand Palette</p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-blue-500 border border-white" />
            <span className="w-3.5 h-3.5 rounded-full bg-stone-900 border border-white" />
            <span className="w-3.5 h-3.5 rounded-full bg-white border border-stone-300" />
          </div>
        </div>
      </div>
    );
  }

  // 3. WEBSITE DESIGN SAMPLE WITH REALISTIC BROWSER MOCKUP
  if (work.sampleType === 'website') {
    return (
      <div className="relative w-full h-[270px] sm:h-[330px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/40 bg-white flex flex-col justify-between group/web">
        {/* Browser Chrome Header */}
        <div className="bg-stone-100/90 backdrop-blur-sm border-b border-stone-200 px-4 py-2.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1 rounded-md text-[10px] font-medium text-stone-500 max-w-[180px] sm:max-w-xs truncate shadow-xs">
            <Globe className="w-3 h-3 text-blue-600 shrink-0" />
            <span className="truncate">urbanthread-store.com</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
            Live
          </span>
        </div>

        {/* Website Mockup Preview Body */}
        <div className="relative flex-1 bg-stone-950 overflow-hidden">
          <Image
            src={work.sampleImage || '/portfolio/web-1.svg'}
            alt={work.title}
            fill
            className="object-cover object-top group-hover/web:scale-105 transition-transform duration-500"
          />
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Bottom quick features preview */}
          <div className="absolute bottom-3 inset-x-3 bg-black/65 backdrop-blur-md rounded-xl p-2.5 border border-white/15 flex items-center justify-between text-white text-xs">
            <div>
              <p className="font-bold text-[11px]">Mobile-First Next.js Architecture</p>
              <p className="text-[10px] text-slate-300">Fast 1-Click Checkout &amp; SEO</p>
            </div>
            <a
              href="/our-works"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] px-3 py-1.5 rounded-full shadow-xs"
            >
              Details →
            </a>
          </div>
        </div>
      </div>
    );
  }

  // 4. DIGITAL MARKETING ANALYTICS DASHBOARD SAMPLE
  return (
    <div className="relative w-full h-[270px] sm:h-[330px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/40 bg-[#0B132B] p-5 flex flex-col justify-between text-white group/mkt">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-full">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          <span>Meta Ads Campaign Dashboard</span>
        </span>
        <span className="text-xs font-bold text-sky-300">Live ROI</span>
      </div>

      {/* Bar Chart Visualization */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 my-2">
        <div className="flex items-end gap-2.5 h-24 sm:h-28">
          {[28, 42, 38, 62, 78, 96].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-md transition-all duration-300 ${
                i === 5
                  ? 'bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.5)]'
                  : 'bg-blue-500/40 hover:bg-blue-400/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Key Metric Highlights */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-[10px] text-slate-300">Return on Ad Spend</p>
          <p className="text-base font-extrabold text-sky-300">4.6x ROAS</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-[10px] text-slate-300">Qualified Appointments</p>
          <p className="text-base font-extrabold text-emerald-300">95+ / Month</p>
        </div>
      </div>
    </div>
  );
}

function FeaturedWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [playingVideoUrl, setPlayingVideoUrl] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const total = FEATURED_WORKS.length;

  // Auto-cycle stacked cards every 5s unless hovered or watching modal
  useEffect(() => {
    if (isPaused || playingVideoUrl || previewImage) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, playingVideoUrl, previewImage, total]);

  // Listen to filter-portfolio event dispatched from the Hero Banner CTA buttons
  useEffect(() => {
    const handleFilterEvent = (e: any) => {
      const cat = e.detail?.category;
      if (cat) {
        if (cat === 'graphic-design') setActiveIndex(0);
        else if (cat === 'video-editing') setActiveIndex(1);
        else if (cat === 'web-development') setActiveIndex(2);
        else if (cat === 'digital-marketing') setActiveIndex(3);
        else setActiveIndex(0);

        setTimeout(() => {
          const el = document.getElementById('works') || document.getElementById('our-works');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 50);
      }
    };

    window.addEventListener('filter-portfolio', handleFilterEvent);
    return () => window.removeEventListener('filter-portfolio', handleFilterEvent);
  }, []);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // Depth formula for ViserX stacked deck: 0 is active front, 1..3 peek above
  const getDepth = (index: number) => (index - activeIndex + total) % total;

  return (
    <section id="works" className="py-20 sm:py-24 bg-[#FAF8F5] overflow-hidden scroll-mt-16">
      <div id="our-works" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Title & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 rounded-full">
            Selected Samples
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mt-3.5">
            Explore Featured Works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Real samples of our graphic design creatives, scroll-stopping video Reels with play previews,
            responsive website mockups, and tracked marketing funnels.
          </p>
        </div>

        {/* Stacked Interactive Card Deck */}
        <div
          className="relative max-w-5xl mx-auto pt-[132px] sm:pt-[150px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Deck Container */}
          <div className="relative min-h-[760px] sm:min-h-[700px] lg:min-h-[530px]">
            {FEATURED_WORKS.map((work, index) => {
              const depth = getDepth(index);
              const isFront = depth === 0;

              const translateY = -depth * 44;
              const scale = 1 - depth * 0.045;
              const zIndex = total - depth;
              const opacity = 1 - depth * 0.08;

              return (
                <article
                  key={work.id}
                  onMouseEnter={() => {
                    if (!isFront) setActiveIndex(index);
                  }}
                  onClick={() => {
                    if (!isFront) setActiveIndex(index);
                  }}
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    zIndex,
                    opacity,
                  }}
                  className={`absolute inset-x-0 top-0 rounded-[28px] sm:rounded-[32px] border border-white/60 shadow-xl transition-all duration-500 ease-out ${
                    isFront
                      ? `${work.cardBg} cursor-default shadow-2xl`
                      : `${work.peekBg} cursor-pointer hover:brightness-[1.03]`
                  }`}
                >
                  <div className="p-6 sm:p-9 lg:p-10">
                    {/* Top Category Strip (always visible when card peeks behind) */}
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                      <span className="text-sm sm:text-base font-bold text-[#0B132B]/90 tracking-tight">
                        {work.category}
                      </span>
                      <span className="text-xs font-bold text-[#0B132B]/75 bg-white/45 px-3 py-1 rounded-full">
                        Sample 0{index + 1} / 0{total}
                      </span>
                    </div>

                    {/* Main Split Layout: Left Details + Right Visual Sample */}
                    <div
                      className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center transition-opacity duration-300 ${
                        isFront ? 'opacity-100' : 'opacity-40 pointer-events-none select-none'
                      }`}
                    >
                      {/* Left Column */}
                      <div className="lg:col-span-6 flex flex-col justify-between">
                        <div>
                          <h3 className="text-2xl sm:text-3.5xl lg:text-3.5xl font-extrabold text-[#0B132B] tracking-tight leading-tight">
                            {work.title}
                          </h3>
                          <p className="mt-2.5 text-sm sm:text-base text-[#0B132B]/85 leading-relaxed max-w-md">
                            {work.summary}
                          </p>
                        </div>

                        {/* Two Bold Metrics Badges */}
                        <div className="grid grid-cols-2 gap-4 mt-5 mb-6">
                          {work.stats.map((stat, sIdx) => (
                            <div key={sIdx}>
                              <p className="text-3xl sm:text-4xl font-black text-[#0B132B] tracking-tight">
                                {stat.value}
                              </p>
                              <p className="text-xs sm:text-sm font-semibold text-[#0B132B]/75 mt-0.5">
                                {stat.label}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-3">
                          <Link
                            href="/our-works"
                            className="inline-flex items-center gap-2 bg-[#0B132B] hover:bg-stone-900 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all active:scale-95 shadow-md"
                          >
                            <span>View Full Case Study</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>

                          <a
                            href={buildWhatsAppUrl(
                              `Hi SmartRise! I saw your "${work.title}" (${work.category}) sample and want something similar.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-white/80 hover:bg-white text-stone-900 font-semibold text-xs sm:text-sm px-4 py-3 rounded-full border border-white/60 transition-all shadow-xs"
                          >
                            <MessageCircle className="w-4 h-4 text-blue-600" />
                            <span>Discuss on WhatsApp</span>
                          </a>
                        </div>
                      </div>

                      {/* Right Column: Real Visual Sample (Image / Video Play Button / Web Mockup) */}
                      <div className="lg:col-span-6">
                        <FeaturedWorkVisual
                          work={work}
                          onPlayVideo={(url) => setPlayingVideoUrl(url)}
                          onOpenImage={(img) => setPreviewImage(img)}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Deck Controls & Category Switcher */}
          <div className="relative z-30 mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {FEATURED_WORKS.map((work, idx) => (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    idx === activeIndex
                      ? 'bg-[#0B132B] text-white shadow-sm'
                      : 'bg-white text-stone-600 border border-[#E8E2D8] hover:border-blue-400 hover:text-blue-600'
                  }`}
                >
                  {work.category}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-medium text-stone-400 hidden sm:inline">
                {isPaused ? 'Paused on hover' : 'Auto-playing'}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous work"
                className="w-10 h-10 rounded-full bg-white border border-[#E8E2D8] hover:border-blue-500 text-stone-800 flex items-center justify-center transition shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next work"
                className="w-10 h-10 rounded-full bg-[#0B132B] hover:bg-blue-600 text-white flex items-center justify-center transition shadow-xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 🚀 PROMINENT "SEE ALL WORKS" BUTTON LEADING TO /our-works     */}
        {/* ============================================================== */}
        <div className="mt-16 sm:mt-20 text-center flex flex-col items-center">
          <Link
            href="/our-works"
            className="inline-flex items-center gap-3 bg-[#0B132B] hover:bg-blue-600 text-white font-extrabold text-sm sm:text-base px-9 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:scale-95 group"
          >
            <span>See All Works</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </Link>
          <p className="text-xs sm:text-sm text-stone-500 mt-3.5 max-w-md">
            Want to see the entire portfolio? Browse our complete archive of graphic design, video edits,
            and live client websites with full case studies.
          </p>
        </div>
      </div>

      {/* Interactive Video Playback Modal */}
      {playingVideoUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPlayingVideoUrl(null)}
        >
          <div
            className="relative w-full max-w-3xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPlayingVideoUrl(null)}
              aria-label="Close video"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              src={playingVideoUrl}
              title="SmartRise Reel Video Player"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Interactive Graphic Design High-Res Image Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-2xl max-h-[85vh] w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-white/20 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex-1 min-h-[450px]">
              <Image
                src={previewImage}
                alt="Graphic Design Artwork Preview"
                fill
                className="object-contain p-4"
              />
            </div>
            <div className="bg-stone-950 p-4 border-t border-white/10 flex items-center justify-between text-white text-xs">
              <span className="font-bold">Roast &amp; Bean High-Resolution Creative</span>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                className="bg-white/15 hover:bg-white/25 text-white px-3.5 py-1.5 rounded-full font-semibold transition"
              >
                Close
              </button>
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
    <section id="services" className="py-20 bg-white border-y border-[#E8E2D8] scroll-mt-16">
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
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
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
                <Link
                  href={svc.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-800 group-hover:text-blue-600 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4: THE SMARTRISE SYSTEM (Midnight Navy Brand Contrast)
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
    <section id="system" className="py-20 sm:py-24 bg-[#0B132B] text-white scroll-mt-16">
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
          {/* The Old Way */}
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

          {/* The SmartRise Way */}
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
    <section id="process" className="py-20 sm:py-24 bg-[#FAF8F5] scroll-mt-16">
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
// SECTION 6: CONTACT & FREE AUDIT SECTION
// ============================================================================
function ContactSection() {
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
    <section id="contact" className="py-20 bg-white border-t border-[#E8E2D8] scroll-mt-16">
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
function Footer() {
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
                <Link href="/our-works" className="hover:text-sky-400 transition-colors">
                  Our Works
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-sky-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-400 transition-colors">
                  Free Brand Audit
                </Link>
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
        <FeaturedWorksSection />
        <ServicesOverview />
        <WhySmartRiseSection />
        <ProcessAndTestimonials />
        <ContactSection />
      </main>

      {/* Upgraded Footer */}
      <Footer />
    </div>
  );
}
