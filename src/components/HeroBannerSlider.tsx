'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PortfolioCategory } from '@/types/portfolio';

interface BannerSlide {
  id: string;
  image: string;
  title: string;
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
    title: 'Digital Marketing & Creative Growth',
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
    title: 'Graphic Design Solutions',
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
    title: 'Video Editing Services',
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
    title: 'Outstanding Website Design',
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

  return (
    <section className="relative w-full pt-[74px] sm:pt-[86px] bg-[#FAF8F5] overflow-hidden">
      {/* ============================================================== */}
      {/* 🚀 FULL-WIDTH EDGE-TO-EDGE BANNER FRAME                        */}
      {/* Aspect Ratio 3168 / 1344 (Exact 3K Master Resolution)          */}
      {/* ============================================================== */}
      <div
        className="relative w-full bg-stone-950 overflow-hidden group select-none shadow-sm"
        style={{
          aspectRatio: '3168 / 1344',
          width: '100%',
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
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
                sizes="100vw"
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

        {/* Previous Button Arrow */}
        <button
          onClick={handlePrev}
          aria-label="Previous banner"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-12 md:h-12 rounded-full bg-stone-950/60 hover:bg-blue-600 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Next Button Arrow */}
        <button
          onClick={handleNext}
          aria-label="Next banner"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-12 md:h-12 rounded-full bg-stone-950/60 hover:bg-blue-600 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Dots Indicators at bottom */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 bg-stone-950/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
          {BANNERS.map((banner, idx) => (
            <button
              key={banner.id}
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
