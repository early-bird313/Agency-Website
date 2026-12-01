'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';

interface PortfolioMarqueeRowProps<T> {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  countLabel: string;
  accentBadgeClass: string;
  items: T[];
  speedPxPerSec?: number;
  renderCard: (item: T, isDuplicate: boolean, index: number) => React.ReactNode;
}

export default function PortfolioMarqueeRow<T>({
  id,
  stepNumber,
  title,
  subtitle,
  countLabel,
  accentBadgeClass,
  items,
  speedPxPerSec = 44,
  renderCard,
}: PortfolioMarqueeRowProps<T>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstHalfRef = useRef<HTMLDivElement | null>(null);
  const halfWidthRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);
  const nudgeRemainingRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isPausedRef = useRef<boolean>(false);
  const isTouchingRef = useRef<boolean>(false);
  const touchStartXRef = useRef<number>(0);
  const lastTouchXRef = useRef<number>(0);
  const didSwipeRef = useRef<boolean>(false);

  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const shouldMarquee = items.length >= 3;

  // Repeat items enough times inside each half so wide viewports never show empty gaps
  const repeatedItems = useMemo(() => {
    if (!shouldMarquee) return [];
    const repeatCount = Math.max(1, Math.ceil(6 / items.length));
    const list: T[] = [];
    for (let c = 0; c < repeatCount; c += 1) {
      list.push(...items);
    }
    return list;
  }, [items, shouldMarquee]);

  // Measure the exact width of one half-track for seamless modulo wrapping
  useEffect(() => {
    if (!shouldMarquee) return;
    const el = firstHalfRef.current;
    if (!el) return;

    const measure = () => {
      halfWidthRef.current = el.getBoundingClientRect().width;
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [repeatedItems, shouldMarquee]);

  // Smooth 60fps right-to-left GPU transform loop
  useEffect(() => {
    if (!shouldMarquee || repeatedItems.length === 0) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = halfWidthRef.current;

      if (!isPausedRef.current && !isHoveredRef.current && !isTouchingRef.current) {
        offsetRef.current += speedPxPerSec * dt;
      }

      // Smoothly apply any manual Prev / Next step nudge
      if (Math.abs(nudgeRemainingRef.current) > 0.4) {
        const step = nudgeRemainingRef.current * Math.min(1, dt * 11);
        offsetRef.current += step;
        nudgeRemainingRef.current -= step;
      } else if (nudgeRemainingRef.current !== 0) {
        offsetRef.current += nudgeRemainingRef.current;
        nudgeRemainingRef.current = 0;
      }

      if (halfWidth > 0) {
        offsetRef.current = ((offsetRef.current % halfWidth) + halfWidth) % halfWidth;
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [repeatedItems.length, speedPxPerSec]);

  const handleStep = (deltaPx: number) => {
    nudgeRemainingRef.current += deltaPx;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isTouchingRef.current = true;
    didSwipeRef.current = false;
    const x = e.touches[0].clientX;
    touchStartXRef.current = x;
    lastTouchXRef.current = x;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const x = e.touches[0].clientX;
    const dx = x - lastTouchXRef.current;
    lastTouchXRef.current = x;

    if (Math.abs(x - touchStartXRef.current) > 8) {
      didSwipeRef.current = true;
    }

    // Swiping left (dx < 0) advances right-to-left offset positively
    offsetRef.current -= dx;
    const halfWidth = halfWidthRef.current;
    if (halfWidth > 0) {
      offsetRef.current = ((offsetRef.current % halfWidth) + halfWidth) % halfWidth;
    }
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    }
  };

  const handleTouchEnd = () => {
    isTouchingRef.current = false;
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (didSwipeRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didSwipeRef.current = false;
    }
  };

  return (
    <div id={id} className="scroll-mt-24">
      {/* Row Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8E2D8]">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${accentBadgeClass}`}
              >
                <span>{stepNumber}</span>
                <span>•</span>
                <span>{countLabel}</span>
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-stone-950 tracking-tight">
              {title}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600 max-w-2xl">
              {subtitle}
            </p>
          </div>

          {/* Slider Controls (only shown when marquee loop is active) */}
          {shouldMarquee && (
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-end">
              <button
                type="button"
                onClick={() => handleStep(-380)}
                aria-label={`Slide ${title} left`}
                className="w-10 h-10 rounded-full bg-white border border-[#E8E2D8] hover:border-stone-900 text-stone-700 hover:text-stone-950 flex items-center justify-center shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? `Play ${title} slider` : `Pause ${title} slider`}
                className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-white border border-[#E8E2D8] hover:border-blue-500 text-xs font-semibold text-stone-700 hover:text-blue-600 shadow-xs transition-all cursor-pointer"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleStep(380)}
                aria-label={`Slide ${title} right`}
                className="w-10 h-10 rounded-full bg-white border border-[#E8E2D8] hover:border-stone-900 text-stone-700 hover:text-stone-950 flex items-center justify-center shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Edge-to-Edge Right-to-Left Sliding Marquee Track (or clean static row for 1-2 items) */}
      {items.length === 0 ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-12 text-center bg-white rounded-2xl border border-[#E8E2D8] text-sm text-stone-500">
            No projects added in {title} yet.
          </div>
        </div>
      ) : !shouldMarquee ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-wrap items-stretch gap-6">
            {items.map((item, idx) => renderCard(item, false, idx))}
          </div>
        </div>
      ) : (
        <div
          className="relative w-full overflow-hidden py-2"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onFocusCapture={() => {
            isHoveredRef.current = true;
          }}
          onBlurCapture={() => {
            isHoveredRef.current = false;
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClickCapture={handleClickCapture}
        >
          {/* Soft Edge Fade Gradients matching #FAF8F5 canvas */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-12 md:w-20 bg-gradient-to-r from-[#FAF8F5] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-12 md:w-20 bg-gradient-to-l from-[#FAF8F5] to-transparent z-10"
          />

          <div ref={trackRef} className="flex w-max will-change-transform pl-4 sm:pl-8">
            {/* Primary Track Half */}
            <div ref={firstHalfRef} className="flex items-stretch gap-6 pr-6 shrink-0">
              {repeatedItems.map((item, idx) => renderCard(item, false, idx))}
            </div>

            {/* Identical Duplicate Half for Seamless Infinite Loop */}
            <div
              aria-hidden="true"
              className="flex items-stretch gap-6 pr-6 shrink-0"
            >
              {repeatedItems.map((item, idx) => renderCard(item, true, idx))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
