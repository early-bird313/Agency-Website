'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PortfolioCategory } from '@/types/portfolio';

interface BannerSlide {
  id: string;
  image: string;
  bgColor: string;
  title: string;
  headlineTop: string;
  headlineAccent: string;
  ctaText: string;
  targetCategory: PortfolioCategory;
  categoryLabel: string;
  btnCoords: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
}

const BANNERS: BannerSlide[] = [
  {
    id: 'main',
    image: '/banners/banner-main.jpg',
    bgColor: '#0A1529',
    title: 'Digital Marketing & Creative Growth',
    headlineTop: 'DIGITAL MARKETING',
    headlineAccent: '& CREATIVE GROWTH',
    ctaText: 'Start Growing',
    targetCategory: 'all',
    categoryLabel: 'All Services',
    btnCoords: {
      left: '5.43%',
      top: '65.48%',
      width: '21.46%',
      height: '11.31%',
    },
  },
  {
    id: 'graphic',
    image: '/banners/banner-graphic.jpg',
    bgColor: '#0D1530',
    title: 'Graphic Design Solutions',
    headlineTop: 'GRAPHIC DESIGN',
    headlineAccent: 'SOLUTIONS',
    ctaText: 'Explore Work',
    targetCategory: 'graphic-design',
    categoryLabel: 'Graphic Design',
    btnCoords: {
      left: '6.94%',
      top: '64.58%',
      width: '18.06%',
      height: '10.12%',
    },
  },
  {
    id: 'video',
    image: '/banners/banner-video.jpg',
    bgColor: '#0A1229',
    title: 'Video Editing Services',
    headlineTop: 'VIDEO EDITING',
    headlineAccent: 'SERVICES',
    ctaText: 'Watch Reels',
    targetCategory: 'video-editing',
    categoryLabel: 'Video Editing',
    btnCoords: {
      left: '7.32%',
      top: '66.07%',
      width: '19.07%',
      height: '11.61%',
    },
  },
  {
    id: 'web',
    image: '/banners/banner-web.jpg',
    bgColor: '#0D132C',
    title: 'Outstanding Website Design',
    headlineTop: 'OUTSTANDING',
    headlineAccent: 'WEBSITE DESIGN',
    ctaText: 'View Projects',
    targetCategory: 'web-development',
    categoryLabel: 'Website Design',
    btnCoords: {
      left: '7.89%',
      top: '67.11%',
      width: '18.24%',
      height: '10.27%',
    },
  },
];

export default function HeroBannerSlider() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [clickedBtnId, setClickedBtnId] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play slide every 6 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % BANNERS.length);
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % BANNERS.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX;
    if (diffX > 45) handlePrev();
    if (diffX < -45) handleNext();
    setTouchStartX(null);
  };

  const handleCtaClick = (category: PortfolioCategory, id: string) => {
    // Provide instant visual click feedback
    setClickedBtnId(id);
    setTimeout(() => setClickedBtnId(null), 300);

    // Dispatch event to switch portfolio category and scroll smoothly
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('filter-portfolio', {
          detail: { category },
        })
      );
    }
  };

  const activeBanner = BANNERS[currentIdx];

  return (
    <section className="relative w-full pt-[74px] sm:pt-[86px] bg-[#FAF8F5] overflow-hidden">
      {/* ============================================================== */}
      {/* 📱 MOBILE HERO SLIDER (< 640px): Full-Width Edge-to-Edge       */}
      {/* ============================================================== */}
      <div
        className="sm:hidden relative w-full rounded-none overflow-hidden select-none transition-colors duration-500"
        style={{ backgroundColor: activeBanner.bgColor }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative min-h-[505px]">
          {BANNERS.map((banner, index) => {
            const isActive = index === currentIdx;
            return (
              <div
                key={banner.id}
                className={`transition-opacity duration-500 ease-in-out ${
                  isActive
                    ? 'relative opacity-100 z-10'
                    : 'absolute inset-0 opacity-0 z-0 pointer-events-none'
                }`}
              >
                {/* Top Native Typography & Interactive CTA */}
                <div className="px-5 pt-7 pb-4 text-left relative z-20">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
                    SMARTRISE STUDIO
                  </span>
                  <h1 className="text-[28px] font-black uppercase tracking-tight leading-[1.06] text-white">
                    <span className="block">{banner.headlineTop}</span>
                    <span className="block text-[#38BDF8]">{banner.headlineAccent}</span>
                  </h1>
                  <button
                    type="button"
                    onClick={() => handleCtaClick(banner.targetCategory, `${banner.id}-mobile`)}
                    className="mt-4 inline-flex items-center gap-2 bg-[#0052FF] hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-[0_8px_20px_rgba(0,82,255,0.4)] active:scale-95 transition-all"
                  >
                    <span>{banner.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Bottom Right-Half 3D Artwork Showcase (no cropped left text) */}
                <div
                  className="relative w-full aspect-[10/9] overflow-hidden"
                  style={{ backgroundColor: banner.bgColor }}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-8 z-10 pointer-events-none"
                    style={{
                      background: `linear-gradient(to bottom, ${banner.bgColor}, transparent)`,
                    }}
                  />
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    width={3168}
                    height={1344}
                    quality={100}
                    unoptimized
                    priority={index <= 1}
                    className="absolute right-0 top-0 h-full w-auto max-w-none select-none"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-stone-950/75 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
          {BANNERS.map((banner, idx) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentIdx
                  ? 'w-6 h-1.5 bg-blue-500'
                  : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${idx + 1}: ${banner.title}`}
            />
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 🖥️ TABLET & DESKTOP FULL-BLEED 3K MASTER BANNER (>= 640px)     */}
      {/* Full screen dark backdrop (no rounded corners) + zoom-scaling  */}
      {/* ============================================================== */}
      <div
        className="hidden sm:block relative w-full rounded-none overflow-hidden group select-none transition-colors duration-700"
        style={{ backgroundColor: activeBanner.bgColor }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="relative w-full max-w-[1440px] mx-auto overflow-hidden"
          style={{
            aspectRatio: '3168 / 1344',
          }}
        >
          {/* Banner Images */}
          {BANNERS.map((banner, index) => {
            const isActive = index === currentIdx;
            const isPressed = clickedBtnId === banner.id;

            return (
              <div
                key={banner.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  priority={index <= 1}
                  quality={100}
                  unoptimized
                  className="object-cover object-center w-full h-full select-none"
                  sizes="(min-width: 1440px) 1440px, 100vw"
                />

                {/* Soft edge blend into outer full-bleed dark canvas on wide/zoomed-out screens */}
                <div
                  className="hidden 2xl:block absolute inset-y-0 left-0 w-12 pointer-events-none z-20"
                  style={{
                    background: `linear-gradient(to right, ${banner.bgColor}, transparent)`,
                  }}
                />
                <div
                  className="hidden 2xl:block absolute inset-y-0 right-0 w-12 pointer-events-none z-20"
                  style={{
                    background: `linear-gradient(to left, ${banner.bgColor}, transparent)`,
                  }}
                />

                {/* ============================================================== */}
                {/* 🎯 EXACT PIXEL-PERFECT CLICKABLE CTA BUTTON HOTSPOT            */}
                {/* ============================================================== */}
                <button
                  type="button"
                  onClick={() => handleCtaClick(banner.targetCategory, banner.id)}
                  aria-label={`${banner.ctaText} - Go to ${banner.categoryLabel}`}
                  style={{
                    left: banner.btnCoords.left,
                    top: banner.btnCoords.top,
                    width: banner.btnCoords.width,
                    height: banner.btnCoords.height,
                  }}
                  className={`absolute rounded-full cursor-pointer z-30 transition-all duration-150 focus:outline-none ${
                    isPressed ? 'scale-90 opacity-80' : 'hover:scale-[1.02]'
                  }`}
                >
                  {/* Visual hover highlight & click ripple */}
                  <span className="absolute inset-0 rounded-full border-2 border-blue-400/0 hover:border-blue-300 hover:bg-white/15 hover:shadow-[0_0_25px_rgba(0,102,255,0.7)] active:bg-blue-600/30 transition-all duration-200" />
                </button>

                {/* Additional interactive nodes on Main Banner */}
                {banner.id === 'main' && (
                  <>
                    {/* Graphic Design Node */}
                    <button
                      type="button"
                      onClick={() => handleCtaClick('graphic-design', 'main-graphic')}
                      title="View Graphic Design Works"
                      className="absolute right-[5.5%] top-[14.8%] w-[13.5%] h-[16.5%] rounded-2xl cursor-pointer z-30 hover:border-2 hover:border-blue-400/60 hover:bg-white/5 active:scale-95 transition-all"
                    />
                    {/* Website Design Node */}
                    <button
                      type="button"
                      onClick={() => handleCtaClick('web-development', 'main-web')}
                      title="View Website Design Works"
                      className="absolute right-[5.5%] top-[61.5%] w-[13.5%] h-[16.5%] rounded-2xl cursor-pointer z-30 hover:border-2 hover:border-blue-400/60 hover:bg-white/5 active:scale-95 transition-all"
                    />
                    {/* Video Editing Node */}
                    <button
                      type="button"
                      onClick={() => handleCtaClick('video-editing', 'main-video')}
                      title="View Video Editing Works"
                      className="absolute right-[35.5%] top-[61.5%] w-[13.5%] h-[16.5%] rounded-2xl cursor-pointer z-30 hover:border-2 hover:border-blue-400/60 hover:bg-white/5 active:scale-95 transition-all"
                    />
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Previous Button Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous banner"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 rounded-full bg-stone-950/60 hover:bg-blue-600 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Next Button Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next banner"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 rounded-full bg-stone-950/60 hover:bg-blue-600 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots Indicators at bottom */}
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 bg-stone-950/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
          {BANNERS.map((banner, idx) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentIdx
                  ? 'w-7 h-2 bg-blue-500 shadow-sm'
                  : 'w-2 h-2 bg-white/40 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${idx + 1}: ${banner.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
