'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PortfolioItem } from '@/types/portfolio';
import {
  buildWhatsAppUrl,
  findPortfolioProjectById,
  formatDisplayUrl,
  loadPortfolioProjects,
  LOCAL_STORAGE_KEY,
  normalizeExternalUrl,
  PORTFOLIO_UPDATED_EVENT,
} from '@/lib/portfolio';
import {
  ArrowLeft,
  ArrowUpRight,
  Building,
  Check,
  Copy,
  ExternalLink,
  Globe,
  Lock,
  Maximize2,
  MessageCircle,
  Monitor,
  Tag,
} from 'lucide-react';

function WebsiteShowcaseContent() {
  const searchParams = useSearchParams();
  const projectId = searchParams.get('id') ?? '';

  const [project, setProject] = useState<PortfolioItem | null>(null);
  const [otherWebsites, setOtherWebsites] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'viewport' | 'full'>('viewport');
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      const [found, all] = await Promise.all([
        findPortfolioProjectById(projectId),
        loadPortfolioProjects(),
      ]);

      if (!mounted) return;
      setProject(found);
      setOtherWebsites(
        all.filter(
          (item) => item.category === 'web-development' && item.id !== found?.id
        )
      );
      setLoading(false);
    }

    if (projectId) {
      load();
    } else {
      setLoading(false);
    }

    const handlePortfolioUpdate = () => {
      if (projectId) load();
    };
    const handleStorage = (e: StorageEvent) => {
      if ((e.key === LOCAL_STORAGE_KEY || e.key === null) && projectId) {
        load();
      }
    };

    window.addEventListener(PORTFOLIO_UPDATED_EVENT, handlePortfolioUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      mounted = false;
      window.removeEventListener(PORTFOLIO_UPDATED_EVENT, handlePortfolioUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, [projectId]);

  const liveUrl = project?.liveDemoUrl ? normalizeExternalUrl(project.liveDemoUrl) : '';

  const handleCopyUrl = () => {
    if (!liveUrl) return;
    navigator.clipboard.writeText(liveUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/our-works#website-design"
              className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-blue-600 transition-colors bg-white border border-[#E8E2D8] px-4 py-2 rounded-full shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Our Works</span>
            </Link>
          </div>

          {loading ? (
            <div className="bg-white rounded-3xl border border-[#E8E2D8] p-12 text-center shadow-xs">
              <div className="w-10 h-10 rounded-full border-2 border-blue-600 border-t-transparent animate-spin mx-auto mb-4" />
              <p className="text-sm text-stone-500 font-medium">
                Loading website showcase...
              </p>
            </div>
          ) : !project ? (
            <div className="bg-white rounded-3xl border border-[#E8E2D8] p-10 sm:p-14 text-center max-w-xl mx-auto shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4 border border-blue-100">
                <Globe className="w-7 h-7" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-stone-950 tracking-tight">
                Website Project Not Found
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-stone-600">
                The website showcase you are looking for may have been moved or removed.
              </p>
              <Link
                href="/our-works"
                className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-full transition-all shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Explore All Works</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-10 sm:space-y-12">
              {/* Project Header & Primary CTAs */}
              <div className="bg-white rounded-3xl border border-[#E8E2D8] p-6 sm:p-10 shadow-xs">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        <Globe className="w-3.5 h-3.5" />
                        <span>Website Design</span>
                      </span>

                      {project.client && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 bg-[#FAF8F5] border border-[#E8E2D8] px-3.5 py-1 rounded-full">
                          <Building className="w-3.5 h-3.5 text-stone-400" />
                          <span>{project.client}</span>
                        </span>
                      )}

                      {liveUrl && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Live Website</span>
                        </span>
                      )}
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-950 tracking-tight leading-[1.1]">
                      {project.title}
                    </h1>

                    <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed max-w-2xl">
                      {project.description}
                    </p>

                    {project.tags && project.tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <Tag className="w-3.5 h-3.5 text-stone-400" />
                        {project.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-medium text-stone-600 bg-[#FAF8F5] border border-[#E8E2D8]/80 px-2.5 py-1 rounded-lg"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Primary Action Buttons */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                    {liveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md shadow-blue-600/20 transition-all active:scale-95"
                      >
                        <span>Visit Live Website</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}

                    <a
                      href={buildWhatsAppUrl(
                        `I checked out your website project "${project.title}" and want to build a similar website for my business.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0B132B] hover:bg-stone-800 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-xs transition-all active:scale-95"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Build Similar Site</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Website Live Screenshot Browser Showcase */}
              <div className="space-y-4">
                {/* Preview Controls Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-stone-700">
                    <Monitor className="w-4 h-4 text-blue-600" />
                    <span>Live Website Screenshot Preview</span>
                    {viewMode === 'viewport' && (
                      <span className="text-xs font-medium text-stone-400 hidden md:inline">
                        — Scroll inside the frame to explore the full page
                      </span>
                    )}
                  </div>

                  <div className="inline-flex items-center bg-white border border-[#E8E2D8] rounded-full p-1 self-start sm:self-auto shadow-2xs">
                    <button
                      type="button"
                      onClick={() => setViewMode('viewport')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        viewMode === 'viewport'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Browser Viewport</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('full')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        viewMode === 'full'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Full Page Screenshot</span>
                    </button>
                  </div>
                </div>

                {/* Browser Frame */}
                <div className="rounded-3xl overflow-hidden border border-[#E8E2D8] shadow-xl bg-white">
                  {/* Realistic Browser Chrome Bar */}
                  <div className="bg-stone-900 px-4 sm:px-6 py-3 border-b border-stone-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                      <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                      <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                    </div>

                    {/* URL Bar */}
                    <div className="flex-1 max-w-xl mx-auto flex items-center justify-between gap-2 bg-stone-950/90 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-mono text-stone-300">
                      <div className="flex items-center gap-2 min-w-0">
                        <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">
                          {liveUrl || `https://${formatDisplayUrl(project.liveDemoUrl)}`}
                        </span>
                      </div>

                      {liveUrl && (
                        <button
                          type="button"
                          onClick={handleCopyUrl}
                          title="Copy live website link"
                          className="text-stone-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                        >
                          {copiedUrl ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Open Live Link Action */}
                    {liveUrl ? (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 rounded-full transition-colors shrink-0"
                      >
                        <span>Open Live</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-[11px] font-semibold text-stone-400 px-2">
                        Preview
                      </span>
                    )}
                  </div>

                  {/* Website Screenshot Container */}
                  <div
                    className={`w-full bg-stone-100 ${
                      viewMode === 'viewport'
                        ? 'max-h-[68vh] sm:max-h-[720px] overflow-y-auto'
                        : 'overflow-visible'
                    }`}
                  >
                    <Image
                      src={project.fullScreenshotUrl || project.imageUrl}
                      alt={`${project.title} full website screenshot`}
                      width={1200}
                      height={2175}
                      className="w-full h-auto block"
                      priority
                      unoptimized
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Action Banner */}
              <div className="rounded-3xl bg-[#0B132B] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-blue-900/60 shadow-lg">
                <div className="max-w-xl">
                  <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                    Launch Your Website
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1.5">
                    Want a high-converting website like this?
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    We design and develop fast, mobile-first websites tailored to convert visitors into paying customers.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-3.5 rounded-full border border-white/20 transition-all"
                    >
                      <span>Visit Live Link</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={buildWhatsAppUrl(
                      `Hi! I loved "${project.title}" and want to discuss a custom website for my business.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Start Your Project</span>
                  </a>
                </div>
              </div>

              {/* More Website Projects */}
              {otherWebsites.length > 0 && (
                <section className="pt-4">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl sm:text-2xl font-black text-stone-950 tracking-tight">
                      More Website Projects
                    </h2>
                    <Link
                      href="/our-works#website-design"
                      className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                    >
                      <span>View All</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {otherWebsites.slice(0, 3).map((item) => (
                      <Link
                        key={item.id}
                        href={`/our-works/website?id=${encodeURIComponent(item.id)}`}
                        className="group bg-white rounded-2xl overflow-hidden border border-[#E8E2D8] shadow-xs hover:shadow-lg hover:border-blue-400 transition-all flex flex-col"
                      >
                        <div className="relative w-full aspect-[4/3] bg-[#27282C] overflow-hidden">
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            unoptimized
                            className="object-contain group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1">
                              {item.client || 'Website'}
                            </div>
                            <h3 className="font-bold text-base text-stone-950 group-hover:text-blue-600 transition-colors line-clamp-1">
                              {item.title}
                            </h3>
                          </div>
                          <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-stone-500">
                            <span>Open Showcase</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-blue-600" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function WebsiteShowcasePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900">
          <Navbar />
          <main className="flex-1 pt-24 sm:pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white rounded-3xl border border-[#E8E2D8] p-12 text-center shadow-xs">
                <div className="w-10 h-10 rounded-full border-2 border-blue-600 border-t-transparent animate-spin mx-auto mb-4" />
                <p className="text-sm text-stone-500 font-medium">
                  Loading website showcase...
                </p>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      }
    >
      <WebsiteShowcaseContent />
    </Suspense>
  );
}
