'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Sparkles, Layers } from 'lucide-react';
import { PortfolioCategory } from '@/types/portfolio';

interface BannerSlide {
  id: string;
  image: string;
  title: string;
  ctaText: string;
  targetCategory: PortfolioCategory;
  categoryLabel: string;
}

const BANNERS: BannerSlide[] = [
  {
    id: 'main',
    image: '/banners/banner-main.jpg',
    title: 'Digital Marketing & Creative Growth',
    ctaText: 'Start Growing',
    targetCategory: 'all',
    categoryLabel: 'All Services',
  },
  {
    id: 'graphic',
    image: '/banners/banner-graphic.jpg',
    title: 'Graphic Design Solutions',
    ctaText: 'Explore Work',
    targetCategory: 'graphic-design',
    categoryLabel: 'Graphic Design',
  },
  {
    id: 'video',
    image: '/banners/banner-video.jpg',
    title: 'Video Editing Services',
    ctaText: 'Watch Reels',
    targetCategory: 'video-editing',
    categoryLabel: 'Video Editing',
  },
  {
    id: 'web',
    image: '/banners/banner-web.jpg',
    title: 'Outstanding Website Design',
    ctaText: 'View Projects',
    targetCategory: 'web-development',
    categoryLabel: 'Website Design',
  },
];

export default function HeroBannerSlider() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play every 5.5 seconds (pauses on user hover)
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % BANNERS.length);
    }, 5500);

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

  const handleCtaClick = (category: PortfolioCategory) => {
    // Dispatch custom event to tell PortfolioSection to switch category and scroll
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('filter-portfolio', {
          detail: { category },
        })
      );
    }
  };

  return (
    <section className="relative pt-24 sm:pt-28 md:pt-32 pb-10 bg-white overflow-hidden text-slate-900">
      {/* Background Ambient Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-100/60 blur-[100px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Slide Frame (1920x786 aspect ratio) */}
        <div
          className="relative w-full aspect-[1920/786] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl border border-slate-200/80 bg-slate-950 group transition-shadow duration-300"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Banner Images with Cross-fade transition */}
          {BANNERS.map((banner, index) => {
            const isActive = index === currentIdx;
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
                  priority={index === 0}
                  className="object-cover object-center"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                />

                {/* ============================================================== */}
                {/* 🎯 CLICKABLE CTA HOTSPOT (Matched directly to the banner button) */}
                {/* Coordinates: Left ~4.8%, Top ~64.5%, Width ~19.8%, Height ~11.8% */}
                {/* ============================================================== */}
                <button
                  type="button"
                  onClick={() => handleCtaClick(banner.targetCategory)}
                  aria-label={`${banner.ctaText} - View ${banner.categoryLabel}`}
                  className="absolute left-[4.8%] top-[64.5%] w-[19.8%] h-[11.8%] rounded-full cursor-pointer z-30 transition-all duration-200 group/btn focus:outline-none focus:ring-4 focus:ring-blue-400"
                >
                  {/* Subtle interactive hover highlight/pulse effect */}
                  <span className="absolute inset-0 rounded-full ring-2 ring-blue-400/0 group-hover/btn:ring-blue-400/90 group-hover/btn:bg-white/10 group-hover/btn:shadow-[0_0_30px_rgba(0,102,255,0.8)] transition-all duration-300" />
                  
                  {/* Hover indicator tooltip */}
                  <span className="opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-blue-600 text-white text-[10px] md:text-xs font-semibold px-2.5 py-1 rounded-md shadow-lg pointer-events-none hidden sm:block">
                    Click to view {banner.categoryLabel}
                  </span>
                </button>

                {/* Additional interactive nodes for Main Banner */}
                {banner.id === 'main' && (
                  <>
                    {/* Graphic Design Node (Top-Right node in diagram) */}
                    <button
                      type="button"
                      onClick={() => handleCtaClick('graphic-design')}
                      title="View Graphic Design Works"
                      className="absolute right-[5.5%] top-[14.8%] w-[13.5%] h-[16.5%] rounded-2xl cursor-pointer z-30 hover:ring-2 hover:ring-blue-400/70 hover:bg-white/5 transition-all"
                    />
                    {/* Website Design Node (Bottom-Right node in diagram) */}
                    <button
                      type="button"
                      onClick={() => handleCtaClick('web-development')}
                      title="View Website Design Works"
                      className="absolute right-[5.5%] top-[61.5%] w-[13.5%] h-[16.5%] rounded-2xl cursor-pointer z-30 hover:ring-2 hover:ring-blue-400/70 hover:bg-white/5 transition-all"
                    />
                    {/* Video Editing Node (Bottom-Left node in diagram) */}
                    <button
                      type="button"
                      onClick={() => handleCtaClick('video-editing')}
                      title="View Video Editing Works"
                      className="absolute right-[35.5%] top-[61.5%] w-[13.5%] h-[16.5%] rounded-2xl cursor-pointer z-30 hover:ring-2 hover:ring-blue-400/70 hover:bg-white/5 transition-all"
                    />
                  </>
                )}
              </div>
            );
          })}

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            aria-label="Previous banner"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-11 md:h-11 rounded-full bg-slate-950/60 hover:bg-blue-600 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Next banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-11 md:h-11 rounded-full bg-slate-950/60 hover:bg-blue-600 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Bottom Dots Indicator */}
          <div className="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-slate-950/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
            {BANNERS.map((banner, idx) => (
              <button
                key={banner.id}
                onClick={() => setCurrentIdx(idx)}
                className={`transition-all duration-300 rounded-full ${
                  idx === currentIdx
                    ? 'w-7 h-2 bg-blue-500 shadow-sm'
                    : 'w-2 h-2 bg-white/40 hover:bg-white/80'
                }`}
                aria-label={`Go to slide ${idx + 1}: ${banner.title}`}
              />
            ))}
          </div>
        </div>

        {/* Quick Category Selector Pills Below Banner */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {BANNERS.map((banner, idx) => {
            const isActive = idx === currentIdx;
            return (
              <button
                key={banner.id}
                onClick={() => {
                  setCurrentIdx(idx);
                  handleCtaClick(banner.targetCategory);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 ring-2 ring-blue-500/30 scale-105'
                    : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {banner.id === 'main' ? (
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                ) : (
                  <Layers className="w-3.5 h-3.5 text-slate-400" />
                )}
                <span>{banner.categoryLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
