'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PortfolioItem } from '@/types/portfolio';
import { INITIAL_PORTFOLIO_ITEMS } from '@/lib/constants';
import {
  formatDisplayUrl,
  loadPortfolioProjects,
  LOCAL_STORAGE_KEY,
  PORTFOLIO_UPDATED_EVENT,
} from '@/lib/portfolio';
import PortfolioMarqueeRow from './PortfolioMarqueeRow';
import ProjectModal from './ProjectModal';
import {
  ArrowUpRight,
  Film,
  Globe,
  Layers,
  Palette,
  Play,
} from 'lucide-react';

export default function PortfolioSection() {
  const [projects, setProjects] = useState<PortfolioItem[]>(INITIAL_PORTFOLIO_ITEMS);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function fetchAll() {
      const loaded = await loadPortfolioProjects();
      if (mounted) {
        setProjects(loaded);
        setLoading(false);
      }
    }
    fetchAll();

    const handlePortfolioUpdate = () => {
      fetchAll();
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEY || e.key === null) {
        fetchAll();
      }
    };

    window.addEventListener(PORTFOLIO_UPDATED_EVENT, handlePortfolioUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      mounted = false;
      window.removeEventListener(PORTFOLIO_UPDATED_EVENT, handlePortfolioUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Ensure direct hash targets (#website-design, #video-editing, #graphic-design) scroll accurately
  useEffect(() => {
    if (typeof window === 'undefined' || loading) return;
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const timer = setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => clearTimeout(timer);
  }, [loading]);

  const websiteProjects = useMemo(
    () => projects.filter((p) => p.category === 'web-development'),
    [projects]
  );

  const videoProjects = useMemo(
    () => projects.filter((p) => p.category === 'video-editing'),
    [projects]
  );

  const graphicProjects = useMemo(
    () => projects.filter((p) => p.category === 'graphic-design'),
    [projects]
  );

  return (
    <section
      id="our-works"
      className="pt-8 pb-20 sm:pt-12 sm:pb-24 bg-[#FAF8F5] overflow-hidden"
    >
      {/* Top Header: "Our Works" + Subtitle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 sm:mb-20 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3.5 py-1.5 rounded-full mb-4 border border-blue-200/70">
          <Layers className="w-3.5 h-3.5" />
          <span>Portfolio Showcase</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-stone-950 tracking-tight">
          Our Works
        </h1>

        <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
          Explore our curated portfolio across Website Design, high-retention Video Editing, and scroll-stopping Graphic Design built to help brands grow online.
        </p>
      </div>

      {loading && projects.length === 0 ? (
        <div className="py-20 text-center text-stone-400 text-sm">
          Loading portfolio works...
        </div>
      ) : (
        <div className="space-y-16 sm:space-y-24">
          {/* ============================================================== */}
          {/* 01. WEBSITE DESIGN — Dedicated Page + Live Link on Click       */}
          {/* ============================================================== */}
          <PortfolioMarqueeRow
            id="website-design"
            stepNumber="01"
            title="Website Design"
            subtitle="High-converting websites & web platforms. Click any project to open its dedicated showcase page with a full live screenshot and live website link."
            countLabel={`${websiteProjects.length} ${websiteProjects.length === 1 ? 'Website' : 'Websites'}`}
            accentBadgeClass="bg-blue-50 text-blue-700 border-blue-200"
            items={websiteProjects}
            speedPxPerSec={42}
            renderCard={(project, isDuplicate, idx) => (
              <Link
                key={`web-${project.id}-${isDuplicate ? 'dup' : 'main'}-${idx}`}
                href={`/our-works/website?id=${encodeURIComponent(project.id)}`}
                tabIndex={isDuplicate ? -1 : undefined}
                className="group w-[300px] sm:w-[360px] lg:w-[400px] shrink-0 bg-white rounded-3xl overflow-hidden border border-[#E8E2D8] shadow-xs hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col"
              >
                {/* Mini Browser Chrome Bar */}
                <div className="bg-stone-900 px-4 py-2.5 flex items-center justify-between border-b border-stone-800 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-stone-300 max-w-[180px] truncate">
                    <Globe className="w-3 h-3 text-sky-400 shrink-0" />
                    <span className="truncate">{formatDisplayUrl(project.liveDemoUrl)}</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>

                {/* Website Thumbnail Frame */}
                <div className="relative w-full aspect-[4/3] bg-[#27282C] overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-contain group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 300px, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 px-3.5 py-1.5 rounded-full shadow-sm">
                      <span>Open Website Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider truncate">
                        {project.client || 'Web Project'}
                      </span>
                      {project.liveDemoUrl && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                          Live Link
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-stone-950 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-stone-500 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5 overflow-hidden">
                      {(project.tags || []).slice(0, 2).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-medium text-stone-500 bg-[#FAF8F5] px-2.5 py-0.5 rounded-md border border-[#E8E2D8]/70"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-blue-600 inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                      <span>Preview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            )}
          />

          {/* ============================================================== */}
          {/* 02. VIDEO EDITING — Inline Video Player Modal (No New Page)    */}
          {/* ============================================================== */}
          <PortfolioMarqueeRow
            id="video-editing"
            stepNumber="02"
            title="Video Editing"
            subtitle="High-retention Reels, commercials & storytelling edits. Click any video to watch it right here."
            countLabel={`${videoProjects.length} ${videoProjects.length === 1 ? 'Video' : 'Videos'}`}
            accentBadgeClass="bg-indigo-50 text-indigo-700 border-indigo-200"
            items={videoProjects}
            speedPxPerSec={46}
            renderCard={(project, isDuplicate, idx) => (
              <button
                key={`video-${project.id}-${isDuplicate ? 'dup' : 'main'}-${idx}`}
                type="button"
                onClick={() => setSelectedProject(project)}
                tabIndex={isDuplicate ? -1 : undefined}
                className="group w-[300px] sm:w-[360px] lg:w-[400px] shrink-0 bg-white rounded-3xl overflow-hidden border border-[#E8E2D8] shadow-xs hover:shadow-xl hover:border-indigo-400 transition-all duration-300 flex flex-col text-left cursor-pointer"
              >
                {/* Video Thumbnail */}
                <div className="relative w-full aspect-[4/3] bg-stone-950 overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 300px, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />

                  {/* Top Pill */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white border border-white/15">
                      <Film className="w-3 h-3 text-sky-400" />
                      <span>Video Edit</span>
                    </span>
                  </div>

                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/95 shadow-xl flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Hover Label */}
                  <div className="absolute bottom-3.5 right-3.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-blue-600 px-3 py-1 rounded-full shadow-sm">
                      Watch Now
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-5 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <div className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider mb-1">
                      {project.client || 'Video Production'}
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-stone-950 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-stone-500 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {project.tags && project.tags.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-medium text-stone-500 bg-[#FAF8F5] px-2.5 py-0.5 rounded-md border border-[#E8E2D8]/70"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </button>
            )}
          />

          {/* ============================================================== */}
          {/* 03. GRAPHIC DESIGN — Inline Artwork Modal (No New Page)        */}
          {/* ============================================================== */}
          <PortfolioMarqueeRow
            id="graphic-design"
            stepNumber="03"
            title="Graphic Design"
            subtitle="Brand creatives, social campaigns & ad visuals. Click any artwork to inspect it full size right here."
            countLabel={`${graphicProjects.length} ${graphicProjects.length === 1 ? 'Design' : 'Designs'}`}
            accentBadgeClass="bg-sky-50 text-sky-700 border-sky-200"
            items={graphicProjects}
            speedPxPerSec={40}
            renderCard={(project, isDuplicate, idx) => (
              <button
                key={`graphic-${project.id}-${isDuplicate ? 'dup' : 'main'}-${idx}`}
                type="button"
                onClick={() => setSelectedProject(project)}
                tabIndex={isDuplicate ? -1 : undefined}
                className="group w-[300px] sm:w-[360px] lg:w-[400px] shrink-0 bg-white rounded-3xl overflow-hidden border border-[#E8E2D8] shadow-xs hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col text-left cursor-pointer"
              >
                {/* Artwork Frame (object-contain on midnight canvas prevents cropping 1:1 posters) */}
                <div className="relative w-full aspect-[4/3] bg-[#070D1E] overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-contain p-1.5 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 300px, 400px"
                  />

                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-stone-900 shadow-xs">
                      <Palette className="w-3 h-3 text-blue-600" />
                      <span>Graphic Design</span>
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 px-3.5 py-1.5 rounded-full shadow-sm">
                      <span>View Artwork</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-5 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1">
                      {project.client || 'Brand Creative'}
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-stone-950 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-stone-500 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {project.tags && project.tags.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-medium text-stone-500 bg-[#FAF8F5] px-2.5 py-0.5 rounded-md border border-[#E8E2D8]/70"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </button>
            )}
          />
        </div>
      )}

      {/* Lightbox Modal (for Video Editing & Graphic Design only) */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
