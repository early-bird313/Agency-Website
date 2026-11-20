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
// SECTION 2: 3D COVER-FLOW "FEATURED WORKS" SHOWCASE (IMAGE / VIDEO / WEB MOCKUP)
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

const CATEGORY_TABS = ['All', 'Graphic Design', 'Video Editing', 'Website Design'] as const;

function FeaturedWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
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
          if (idx !== -1) {
            setActiveIndex(idx);
            setSelectedCategory('Graphic Design');
          }
        } else if (cat === 'video-editing') {
          const idx = SHOWCASE_ITEMS.findIndex((it) => it.category === 'Video Editing');
          if (idx !== -1) {
            setActiveIndex(idx);
            setSelectedCategory('Video Editing');
          }
        } else if (cat === 'web-development') {
          const idx = SHOWCASE_ITEMS.findIndex((it) => it.category === 'Website Design');
          if (idx !== -1) {
            setActiveIndex(idx);
            setSelectedCategory('Website Design');
          }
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

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setActiveIndex(0);
    } else {
      const idx = SHOWCASE_ITEMS.findIndex((it) => it.category === cat);
      if (idx !== -1) setActiveIndex(idx);
    }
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
        {/* Header (Top Label, Title, Subtitle matching visual diary reference) */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-[11px] font-bold text-stone-500 uppercase tracking-widest">
            GALLERY &amp; SHOWCASE
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mt-2.5">
            Explore Featured Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
            A visual showcase of what we create: high-converting graphic design, cinematic video reels, and responsive website mockups.
          </p>

          {/* Filter Pills Row with "View More →" */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-7">
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0B132B] text-white shadow-md'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400 hover:bg-stone-50'
                }`}
              >
                {cat}
              </button>
            ))}

            <Link
              href="/our-works"
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white text-stone-700 border border-stone-200 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50/50 transition-all inline-flex items-center gap-1.5"
            >
              <span>View More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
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
