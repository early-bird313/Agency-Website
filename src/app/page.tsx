'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import HeroBannerSlider from '@/components/HeroBannerSlider';
import Footer from '@/components/Footer';
import {
  Palette,
  Film,
  Globe,
  TrendingUp,
  ArrowLeft,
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
  Search,
  Target,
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
// SECTION 1: 3D COVER-FLOW "FEATURED WORKS" SHOWCASE (IMAGE / VIDEO / WEB MOCKUP)
// ============================================================================
interface ShowcaseItem {
  id: string;
  category: 'Graphic Design' | 'Video Editing' | 'Website Design';
  title: string;
  type: 'image' | 'video' | 'website';
  image: string;
  videoUrl?: string;
  mockUrl?: string;
  badge: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'showcase-1',
    category: 'Graphic Design',
    title: 'Brand Identity & Social Kit',
    type: 'image',
    image: '/portfolio/post-1.jpg',
    badge: 'Graphic Design',
  },
  {
    id: 'showcase-2',
    category: 'Video Editing',
    title: 'High-Retention Viral Reel',
    type: 'video',
    image: '/banners/banner-video.jpg',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1',
    badge: 'Video Editing',
  },
  {
    id: 'showcase-3',
    category: 'Website Design',
    title: 'High-Converting Landing Page',
    type: 'website',
    image: '/banners/banner-web.jpg',
    mockUrl: 'smartrise.studio/landing-page',
    badge: 'Website Design',
  },
  {
    id: 'showcase-4',
    category: 'Graphic Design',
    title: 'Creative Social Media Ad',
    type: 'image',
    image: '/portfolio/post-2.jpg',
    badge: 'Graphic Design',
  },
  {
    id: 'showcase-5',
    category: 'Video Editing',
    title: 'Commercial Motion & SFX Reel',
    type: 'video',
    image: '/banners/banner-main.jpg',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1',
    badge: 'Video Editing',
  },
  {
    id: 'showcase-6',
    category: 'Website Design',
    title: 'UrbanThread E-Commerce Experience',
    type: 'website',
    image: '/portfolio/web-1.svg',
    mockUrl: 'urbanthread-store.com',
    badge: 'Website Design',
  },
  {
    id: 'showcase-7',
    category: 'Graphic Design',
    title: 'Brand Solutions & Editorial Poster',
    type: 'image',
    image: '/banners/banner-graphic.jpg',
    badge: 'Graphic Design',
  },
];

function FeaturedWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [playingVideoUrl, setPlayingVideoUrl] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const total = SHOWCASE_ITEMS.length;

  // Auto-play every 4 seconds unless hovered or modal is active
  useEffect(() => {
    if (isPaused || playingVideoUrl || previewImage) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, playingVideoUrl, previewImage, total]);

  // Listen to filter-portfolio event dispatched from Hero Banner CTA buttons
  useEffect(() => {
    const handleFilterEvent = (e: any) => {
      const cat = e.detail?.category;
      if (cat) {
        if (cat === 'graphic-design') {
          const idx = SHOWCASE_ITEMS.findIndex((it) => it.category === 'Graphic Design');
          if (idx !== -1) setActiveIndex(idx);
        } else if (cat === 'video-editing') {
          const idx = SHOWCASE_ITEMS.findIndex((it) => it.category === 'Video Editing');
          if (idx !== -1) setActiveIndex(idx);
        } else if (cat === 'web-development') {
          const idx = SHOWCASE_ITEMS.findIndex((it) => it.category === 'Website Design');
          if (idx !== -1) setActiveIndex(idx);
        }

        setTimeout(() => {
          const el = document.getElementById('works') || document.getElementById('our-works');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    };

    window.addEventListener('filter-portfolio', handleFilterEvent);
    return () => window.removeEventListener('filter-portfolio', handleFilterEvent);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX;
    if (diffX > 50) handlePrev();
    if (diffX < -50) handleNext();
    setTouchStartX(null);
  };

  return (
    <section id="works" className="py-20 sm:py-24 bg-[#FAF8F5] overflow-hidden scroll-mt-16 select-none">
      <div id="our-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header (Clean Title and Subtitle only) */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
            Explore Featured Works
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-stone-600 leading-relaxed">
            A visual showcase of what we create: high-converting graphic design, cinematic video reels, and responsive website mockups.
          </p>
        </div>

        {/* 3D Cover Flow Carousel Container */}
        <div
          className="relative w-full h-[410px] sm:h-[480px] md:h-[520px] lg:h-[550px] flex items-center justify-center my-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {SHOWCASE_ITEMS.map((item, idx) => {
            // Shortest circular offset from activeIndex (-3, -2, -1, 0, 1, 2, 3)
            let offset = (idx - activeIndex + total) % total;
            if (offset > total / 2) offset -= total;

            const abs = Math.abs(offset);
            const isCenter = offset === 0;

            // Slides further than 2 steps away are hidden
            if (abs > 2) {
              return (
                <div
                  key={item.id}
                  style={{
                    transform: `translate(calc(-50% + ${offset > 0 ? 180 : -180}%), -50%) scale(0.6)`,
                    opacity: 0,
                    zIndex: 0,
                    visibility: 'hidden',
                  }}
                  className="absolute left-1/2 top-1/2 pointer-events-none"
                />
              );
            }

            // Calculate horizontal offset percentage and scale for 3D depth
            let xPercent = 0;
            if (offset === 1) xPercent = 68;
            else if (offset === -1) xPercent = -68;
            else if (offset === 2) xPercent = 132;
            else if (offset === -2) xPercent = -132;

            const scale = isCenter ? 1 : abs === 1 ? 0.86 : 0.72;
            const zIndex = 30 - abs * 10;
            const opacity = isCenter ? 1 : abs === 1 ? 0.88 : 0.55;

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (!isCenter) {
                    setActiveIndex(idx);
                  } else {
                    if (item.type === 'video' && item.videoUrl) {
                      setPlayingVideoUrl(item.videoUrl);
                    } else if (item.type === 'image') {
                      setPreviewImage(item.image);
                    }
                  }
                }}
                style={{
                  transform: `translate(calc(-50% + ${xPercent}%), -50%) scale(${scale})`,
                  zIndex,
                  opacity,
                  transition: 'transform 500ms cubic-bezier(0.25, 1, 0.5, 1), opacity 500ms ease, box-shadow 500ms ease',
                }}
                className={`absolute left-1/2 top-1/2 w-[270px] sm:w-[320px] md:w-[350px] lg:w-[380px] h-[370px] sm:h-[440px] md:h-[480px] lg:h-[510px] rounded-[28px] sm:rounded-[32px] overflow-hidden cursor-pointer select-none border-2 transition-shadow duration-500 ${
                  isCenter
                    ? 'border-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] ring-1 ring-black/5'
                    : 'border-white/60 shadow-xl hover:opacity-100 hover:brightness-105'
                }`}
              >
                {/* 1. VIDEO EDITING SLIDE */}
                {item.type === 'video' && (
                  <div className="relative w-full h-full bg-stone-950 flex items-center justify-center overflow-hidden group/vid">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover/vid:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />

                    {/* Top Tag */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="text-[11px] font-bold text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        {item.badge}
                      </span>
                    </div>

                    {/* Circular Glassmorphic Play Button (Prominent & Pulsing) */}
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                      <div className="relative flex items-center justify-center">
                        <div className="absolute w-20 h-20 rounded-full bg-white/20 animate-ping" />
                        <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-white/90 hover:bg-white text-stone-900 flex items-center justify-center shadow-2xl transition-all duration-300 group-hover/vid:scale-110 border-2 border-white">
                          <Play className="w-7 h-7 fill-stone-900 ml-1 text-stone-900" />
                        </div>
                      </div>
                    </div>

                    {/* Bottom Title Bar */}
                    <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between text-white text-xs">
                      <span className="font-semibold text-xs tracking-wide drop-shadow-md truncate">
                        {item.title}
                      </span>
                      <span className="bg-blue-600 text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0">
                        Reel • 0:45
                      </span>
                    </div>
                  </div>
                )}

                {/* 2. WEBSITE DESIGN SLIDE (MAC BROWSER FRAME MOCKUP) */}
                {item.type === 'website' && (
                  <div className="relative w-full h-full bg-stone-900 flex flex-col overflow-hidden group/web">
                    {/* Mac Browser Top Chrome */}
                    <div className="bg-stone-900/90 backdrop-blur-sm border-b border-white/10 px-4 py-2.5 flex items-center justify-between shrink-0 z-20">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                      </div>
                      <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 px-3 py-0.5 rounded-full text-[10px] font-mono text-stone-300 max-w-[170px] truncate shadow-inner">
                        <Globe className="w-3 h-3 text-sky-400 shrink-0" />
                        <span className="truncate">{item.mockUrl || 'smartrise.studio'}</span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>

                    {/* Mockup Image Preview */}
                    <div className="relative flex-1 bg-stone-950 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover object-top group-hover/web:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                      {/* Top Tag */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="text-[11px] font-bold text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                          {item.badge}
                        </span>
                      </div>

                      {/* Bottom Title */}
                      <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between text-white">
                        <span className="font-semibold text-xs tracking-wide drop-shadow-md truncate">
                          {item.title}
                        </span>
                        <span className="bg-emerald-600 text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0">
                          Live Demo
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. GRAPHIC DESIGN SLIDE (HD ARTWORK) */}
                {item.type === 'image' && (
                  <div className="relative w-full h-full bg-stone-950 flex items-center justify-center overflow-hidden group/img">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover/img:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                    {/* Top Tag */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="text-[11px] font-bold text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        {item.badge}
                      </span>
                    </div>

                    {/* Bottom Title */}
                    <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between text-white">
                      <span className="font-semibold text-xs tracking-wide drop-shadow-md truncate">
                        {item.title}
                      </span>
                      <span className="bg-stone-800/90 text-stone-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/10 shrink-0">
                        Creative Art
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Circular Arrow Navigation Controls (Matching reference layout) */}
        <div className="flex items-center justify-center gap-4 mt-8 sm:mt-10">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous work"
            className="w-12 h-12 rounded-full border border-stone-300 hover:border-stone-900 bg-white hover:bg-stone-50 flex items-center justify-center text-stone-800 transition-all active:scale-90 shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next work"
            className="w-12 h-12 rounded-full border border-stone-300 hover:border-stone-900 bg-white hover:bg-stone-50 flex items-center justify-center text-stone-800 transition-all active:scale-90 shadow-sm"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Prominent "See All Works" Button Leading to /our-works */}
        <div className="mt-7 text-center flex flex-col items-center">
          <Link
            href="/our-works"
            className="inline-flex items-center gap-3 bg-[#0B132B] hover:bg-blue-600 text-white font-extrabold text-sm sm:text-base px-9 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:scale-95 group"
          >
            <span>See All Works</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </Link>
          <p className="text-xs sm:text-sm text-stone-500 mt-3 max-w-md">
            Click to visit our dedicated works gallery with full case studies, videos, and live websites.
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
                alt="Artwork Preview"
                fill
                className="object-contain p-4"
              />
            </div>
            <div className="bg-stone-950 p-4 border-t border-white/10 flex items-center justify-between text-white text-xs">
              <span className="font-bold">SmartRise High-Resolution Artwork Preview</span>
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
// SECTION 3: FROM IDEA TO MEASURABLE GROWTH (4-Step Cyber Architecture)
// ============================================================================
function ProcessSection() {
  return (
    <section id="process" className="py-20 sm:py-28 bg-[#070D1E] relative overflow-hidden text-white scroll-mt-16">
        {/* Subtle Cyber Grid Pattern Background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(56, 189, 248, 0.15) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-sky-500/10 blur-[90px] rounded-full pointer-events-none" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-indigo-600/10 blur-[90px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-400 bg-sky-950/80 border border-sky-400/30 px-4 py-1.5 rounded-full shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simple Process</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-3.5">
              From Idea to Measurable Growth
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              How we turn raw ideas into high-converting visuals, cinematic Reels, responsive websites, and scaled ad campaigns.
            </p>
          </div>

          {/* Cyber Diagram (Desktop: 2 Columns + Center Core Hub; Mobile: Stacked with Core Hero) */}
          <div className="relative">
            {/* SVG Curved Connector Lines (Desktop Only) */}
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10"
              viewBox="0 0 1000 620"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGlowLeft" x1="1" y1="0.5" x2="0" y2="0.5">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="lineGlowRight" x1="0" y1="0.5" x2="1" y2="0.5">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Line to Step 01 (Top Left) */}
              <path
                d="M 440 310 C 370 310, 390 145, 330 145"
                fill="none"
                stroke="url(#lineGlowLeft)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <circle cx="380" cy="225" r="3.5" fill="#38bdf8" className="animate-ping" />

              {/* Line to Step 03 (Bottom Left) */}
              <path
                d="M 440 310 C 370 310, 390 475, 330 475"
                fill="none"
                stroke="url(#lineGlowLeft)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <circle cx="380" cy="395" r="3.5" fill="#38bdf8" className="animate-ping" />

              {/* Line to Step 02 (Top Right) */}
              <path
                d="M 560 310 C 630 310, 610 145, 670 145"
                fill="none"
                stroke="url(#lineGlowRight)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <circle cx="620" cy="225" r="3.5" fill="#38bdf8" className="animate-ping" />

              {/* Line to Step 04 (Bottom Right) */}
              <path
                d="M 560 310 C 630 310, 610 475, 670 475"
                fill="none"
                stroke="url(#lineGlowRight)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <circle cx="620" cy="395" r="3.5" fill="#38bdf8" className="animate-ping" />
            </svg>

            {/* 3-Column Cyber Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-center relative z-20">
              {/* Left Column: Step 01 & Step 03 */}
              <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-7">
                {/* Step 01 */}
                <div className="group rounded-[26px] p-6 sm:p-7 border border-white/10 bg-[#0E172E]/90 hover:border-sky-500/40 transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.4)] backdrop-blur-md relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 bg-sky-950/80 border border-sky-400/25 px-3 py-1 rounded-full">
                      Step - 01
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">Discovery</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                    Understanding Client Requirements &amp; Goals
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    We review your current social presence, branding, and website to identify quick conversion wins and gaps.
                  </p>

                  {/* Graphic Mockup Box */}
                  <div className="mt-5 p-4 rounded-2xl bg-black/45 border border-white/5 relative overflow-hidden">
                    <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-[0_0_20px_rgba(56,189,248,0.4)] border border-sky-300/30">
                      <Search className="w-3.5 h-3.5 text-sky-100" />
                      <span>Identifying Brand &amp; Gaps</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 ml-1" />
                    </div>
                  </div>
                </div>

                {/* Step 03 */}
                <div className="group rounded-[26px] p-6 sm:p-7 border border-white/10 bg-[#0E172E]/90 hover:border-sky-500/40 transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.4)] backdrop-blur-md relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 bg-sky-950/80 border border-sky-400/25 px-3 py-1 rounded-full">
                      Step - 03
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">Production</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                    Campaign Setup &amp; Content Creation
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    Designing scroll-stopping visuals, editing 9:16 Reels with dynamic hooks, and developing high-speed web pages.
                  </p>

                  {/* Graphic Mockup Box */}
                  <div className="mt-5 p-4 rounded-2xl bg-black/45 border border-white/5 relative overflow-hidden flex flex-col gap-2">
                    <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-[0_0_20px_rgba(56,189,248,0.4)] border border-sky-300/30 w-fit">
                      <Sparkles className="w-3.5 h-3.5 text-sky-100" />
                      <span>Captivating Visuals &amp; Reels</span>
                    </div>
                    <div className="inline-flex items-center gap-2 bg-white/10 text-slate-300 text-[11px] font-medium px-3 py-1.5 rounded-lg border border-white/5 w-fit">
                      <Film className="w-3.5 h-3.5 text-sky-400" />
                      <span>High-Converting Copy &amp; 60FPS Delivery</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Column: Futuristic Glowing Hub */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center py-4 lg:py-0">
                <div className="relative flex items-center justify-center">
                  {/* Pulsing Ambient Halo */}
                  <div className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-sky-500/20 blur-xl animate-pulse" />

                  {/* Outer Concentric Ring */}
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-sky-500/30 bg-[#0B132B]/90 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(56,189,248,0.3)]">
                    {/* 4 Cyan Pill Connectors on Cardinal Points */}
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-4 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                    <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-4 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                    <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-4 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />

                    {/* Middle Ring */}
                    <div className="w-22 h-22 sm:w-26 sm:h-26 rounded-full border border-blue-400/40 bg-gradient-to-b from-blue-900/60 to-[#070D1E] flex items-center justify-center">
                      {/* Glowing Core Sphere */}
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center shadow-[0_0_25px_rgba(56,189,248,0.9)] border-2 border-white/60">
                        <Zap className="w-7 h-7 text-white fill-white drop-shadow" />
                      </div>
                    </div>
                  </div>
                </div>
                <span className="mt-3 text-[10px] font-mono uppercase tracking-widest text-sky-300/80 bg-sky-950/60 border border-sky-500/20 px-3 py-1 rounded-full">
                  SmartRise Engine
                </span>
              </div>

              {/* Right Column: Step 02 & Step 04 */}
              <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-7">
                {/* Step 02 */}
                <div className="group rounded-[26px] p-6 sm:p-7 border border-white/10 bg-[#0E172E]/90 hover:border-sky-500/40 transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.4)] backdrop-blur-md relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 bg-sky-950/80 border border-sky-400/25 px-3 py-1 rounded-full">
                      Step - 02
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">Strategy</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                    Conducting Market Research &amp; Planning Strategy
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    Clear conversion roadmap for your visuals, Reels, web pages, and targeted ad campaigns.
                  </p>

                  {/* Graphic Mockup Box with Mini Chart */}
                  <div className="mt-5 p-4 rounded-2xl bg-black/45 border border-white/5 relative overflow-hidden flex items-center justify-between gap-3">
                    <div className="flex flex-col gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-sky-300 bg-sky-500/20 border border-sky-400/30 px-2.5 py-0.5 rounded-full w-fit">
                        <Target className="w-3 h-3 text-sky-300" />
                        <span>$3,500+ Target ROI</span>
                      </span>
                      <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600/80 to-blue-500/80 text-white font-bold text-xs px-3.5 py-2 rounded-xl border border-white/10">
                        <TrendingUp className="w-3.5 h-3.5 text-sky-300" />
                        <span>Roadmap &amp; Strategy</span>
                      </div>
                    </div>

                    {/* Mini Visual Bar Chart */}
                    <div className="flex items-end gap-1.5 h-10 px-2 border-l border-white/10">
                      {[35, 55, 45, 80, 65, 100].map((h, i) => (
                        <div
                          key={i}
                          style={{ height: `${h}%` }}
                          className={`w-2.5 rounded-t-sm ${
                            i === 5
                              ? 'bg-sky-400 shadow-[0_0_10px_#38bdf8]'
                              : 'bg-blue-500/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step 04 */}
                <div className="group rounded-[26px] p-6 sm:p-7 border border-white/10 bg-[#0E172E]/90 hover:border-sky-500/40 transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.4)] backdrop-blur-md relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 bg-sky-950/80 border border-sky-400/25 px-3 py-1 rounded-full">
                      Step - 04
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">Scale</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                    Executing Campaigns, Optimization &amp; Scaling
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    Publish high-converting assets, setup Pixel retargeting, and optimize continuously for ROI.
                  </p>

                  {/* Graphic Mockup Box */}
                  <div className="mt-5 p-4 rounded-2xl bg-black/45 border border-white/5 relative overflow-hidden flex flex-col gap-2">
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-[0_0_15px_rgba(56,189,248,0.3)] border border-sky-300/30 w-fit">
                      <Globe className="w-3.5 h-3.5 text-sky-200" />
                      <span>Performance Driven SEO &amp; Ads</span>
                    </div>
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-[0_0_15px_rgba(56,189,248,0.3)] border border-sky-300/30 w-fit">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Unstoppable Growth (4.6x ROI)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}

// ============================================================================
// SECTION 4: SHAPE 1 - PURPLE FREE AUDIT CTA + FORM (Educax Style Shape)
// ============================================================================
function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [auditType, setAuditType] = useState('Social Media Branding & Graphics');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi SmartRise Studio! I'm requesting a Free Audit.
• Name: ${name || 'N/A'}
• Email: ${email || 'N/A'}
• What to Audit: ${auditType}
• Message / Link: ${message || 'No additional message'}`;

    setSubmitted(true);
    if (typeof window !== 'undefined') {
      window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 bg-[#FAF8F5] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Shape 1: Rounded Purple Card with Organic Topographical Contour Curves */}
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#581C87] text-white p-7 sm:p-11 lg:p-14 shadow-2xl shadow-purple-950/20 overflow-hidden">
          {/* Topographical Contour Wave Lines Background (Educax style) */}
          <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden" aria-hidden="true">
            <svg
              className="w-full h-full object-cover"
              viewBox="0 0 1000 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M-50 120 C 200 40, 350 240, 600 150 C 850 60, 950 200, 1050 140"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M-50 200 C 180 120, 320 320, 580 230 C 820 140, 920 300, 1050 220"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M-50 280 C 150 190, 360 400, 620 310 C 850 220, 940 380, 1050 300"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M-50 360 C 220 280, 380 480, 650 390 C 880 300, 930 460, 1050 390"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M-50 440 C 200 360, 420 540, 680 470 C 890 390, 950 520, 1050 480"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Concentric topo contours */}
              <ellipse cx="500" cy="300" rx="420" ry="240" stroke="white" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.6" />
              <ellipse cx="500" cy="300" rx="280" ry="160" stroke="white" strokeWidth="1.5" opacity="0.5" />
              <ellipse cx="500" cy="300" rx="140" ry="80" stroke="white" strokeWidth="1.5" opacity="0.4" />
            </svg>
          </div>

          {/* Glowing Ambient Highlights */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-fuchsia-400/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />

          {/* Two-Column Grid: Left (Audit Value Proposition) & Right (Audit Request Form) */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline & Value Proposition */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-emerald-200 text-xs font-bold uppercase tracking-wider mb-4 border border-white/20 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>Free 360° Growth Audit</span>
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.15]">
                  Request Free Audit
                </h2>

                <p className="mt-4 text-sm sm:text-base text-purple-100/90 leading-relaxed font-normal">
                  Want to know why your ads or posts aren’t converting? Let our senior team inspect your branding visuals, video retention hooks, and website UX. We will deliver 3 high-impact action points — 100% free with zero pushy sales talk.
                </p>
              </div>

              {/* Key Highlights */}
              <div className="mt-8 space-y-3.5">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-purple-100">
                  <span className="w-6 h-6 rounded-full bg-[#4ADE80]/20 border border-[#4ADE80]/40 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                  </span>
                  <span className="font-medium">360° Visual &amp; Retention Performance Review</span>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-purple-100">
                  <span className="w-6 h-6 rounded-full bg-[#4ADE80]/20 border border-[#4ADE80]/40 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                  </span>
                  <span className="font-medium">Actionable 3-Step Growth &amp; Conversion Roadmap</span>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-purple-100">
                  <span className="w-6 h-6 rounded-full bg-[#4ADE80]/20 border border-[#4ADE80]/40 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                  </span>
                  <span className="font-medium">Fast 15-Minute Turnaround via WhatsApp</span>
                </div>
              </div>

              {/* Direct Reach */}
              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-4 text-xs text-purple-200">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>{AGENCY.displayPhone}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>{AGENCY.email}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-9 text-stone-900 shadow-xl border border-stone-100">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
                    Tell Us What to Audit
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 mt-1">
                    Takes 30 seconds — we’ll review your assets and reply directly on WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                        Your Name <span className="text-purple-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Alex Morgan"
                        className="w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-purple-600 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                        Your Email <span className="text-purple-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-purple-600 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* What to Audit (কী অডিট করবে) */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                      কী অডিট করবে (What to Audit) <span className="text-purple-600">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={auditType}
                        onChange={(e) => setAuditType(e.target.value)}
                        className="w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 appearance-none focus:outline-none focus:border-purple-600 focus:bg-white transition-colors cursor-pointer font-medium"
                      >
                        <option value="Social Media Branding & Graphics">
                          🎨 Social Media Branding &amp; Graphics
                        </option>
                        <option value="Video Editing & Reels Retention">
                          🎬 Video Editing &amp; Reels Retention
                        </option>
                        <option value="Website Design, UI/UX & Mockup">
                          💻 Website Design, UI/UX &amp; Mockup
                        </option>
                        <option value="Complete 360° Growth Audit (All-in-One)">
                          🚀 Complete 360° Growth Audit (All-in-One)
                        </option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  {/* Facebook Page / Website Link / Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                      Facebook Page / Website Link / Message
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your Facebook page, website URL, or any specific challenges you're facing..."
                      className="w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-purple-600 focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  {/* Mint Green Pill Submit Button (Educax "Join with Us" Style) */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-[#4ADE80] hover:bg-[#22c55e] text-stone-950 font-black text-sm sm:text-base py-3.5 sm:py-4 px-8 rounded-full shadow-lg shadow-emerald-500/25 transition-all duration-200 active:scale-95 group"
                    >
                      <span>Request Free Audit Now</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {submitted && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2.5 text-xs text-emerald-800 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Opening WhatsApp with your audit details! We usually respond within 15 minutes.</span>
                    </div>
                  )}

                  <p className="text-[11px] text-stone-400 text-center pt-1">
                    🔒 Zero spam guarantee. We respect your privacy.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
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
        <FeaturedWorksSection />
        <ProcessSection />
        <ContactSection />
      </main>

      {/* Upgraded Footer */}
      <Footer />
    </div>
  );
}
