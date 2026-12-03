'use client';

import React, { useEffect, useMemo, useRef } from 'react';

interface PortfolioMarqueeRowProps<T> {
  id: string;
  title: string;
  subtitle: string;
  items: T[];
  speedPxPerSec?: number;
  renderCard: (item: T, isDuplicate: boolean, index: number) => React.ReactNode;
}

export default function PortfolioMarqueeRow<T>({
  id,
  title,
  subtitle,
  items,
  speedPxPerSec = 44,
  renderCard,
}: PortfolioMarqueeRowProps<T>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstHalfRef = useRef<HTMLDivElement | null>(null);
  const halfWidthRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isTouchingRef = useRef<boolean>(false);
  const touchStartXRef = useRef<number>(0);
  const lastTouchXRef = useRef<number>(0);
  const didSwipeRef = useRef<boolean>(false);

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

      if (!isHoveredRef.current && !isTouchingRef.current) {
        offsetRef.current += speedPxPerSec * dt;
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
        <div className="pb-5 border-b border-[#E8E2D8]">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-stone-950 tracking-tight">
            {title}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-stone-600 max-w-2xl">
            {subtitle}
          </p>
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
          <div ref={trackRef} className="flex w-max will-change-transform">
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
