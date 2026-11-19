'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PortfolioCategory, PortfolioItem } from '@/types/portfolio';
import { INITIAL_PORTFOLIO_ITEMS } from '@/lib/constants';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import ProjectModal from './ProjectModal';
import {
  Palette,
  Film,
  Globe,
  LayoutGrid,
  Play,
  ArrowUpRight,
  Layers,
} from 'lucide-react';

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [projects, setProjects] = useState<PortfolioItem[]>(INITIAL_PORTFOLIO_ITEMS);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch projects from Supabase or localStorage fallback
  useEffect(() => {
    async function loadProjects() {
      // 1. Try Supabase if configured
      if (isSupabaseConfigured && supabase) {
        try {
          setLoading(true);
          const { data, error } = await supabase
            .from('portfolio_projects')
            .select('*')
            .order('created_at', { ascending: false });

          if (!error && data && data.length > 0) {
            const mapped: PortfolioItem[] = data.map((item: any) => ({
              id: item.id,
              title: item.title,
              category: item.category,
              description: item.description,
              imageUrl: item.image_url,
              videoUrl: item.video_url,
              liveDemoUrl: item.live_demo_url,
              tags: item.tags || [],
              client: item.client,
              createdAt: item.created_at,
              featured: item.featured,
            }));
            setProjects(mapped);
            setLoading(false);
            return;
          }
        } catch (err) {
          console.warn('Supabase fetch failed, falling back to local storage', err);
        }
      }

      // 2. Check LocalStorage fallback for added projects
      try {
        const local = localStorage.getItem('smartrise_portfolio_items');
        if (local) {
          const parsed = JSON.parse(local);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProjects(parsed);
          }
        }
      } catch {
        // use initial constants
      }
      setLoading(false);
    }

    loadProjects();
  }, []);

  // Listen for filter events triggered from Hero Banner or navigation
  useEffect(() => {
    const handleFilterEvent = (e: any) => {
      const cat = e.detail?.category;
      if (cat) {
        setActiveCategory(cat);
        setTimeout(() => {
          const el = document.getElementById('our-works') || document.getElementById('work');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 50);
      }
    };
    window.addEventListener('filter-portfolio', handleFilterEvent);
    return () => window.removeEventListener('filter-portfolio', handleFilterEvent);
  }, []);

  const categories = [
    { id: 'all' as PortfolioCategory, label: 'All Projects', icon: LayoutGrid },
    { id: 'graphic-design' as PortfolioCategory, label: 'Graphic Design', icon: Palette },
    { id: 'video-editing' as PortfolioCategory, label: 'Video Editing', icon: Film },
    { id: 'web-development' as PortfolioCategory, label: 'Web Development', icon: Globe },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const getCategoryCount = (catId: PortfolioCategory) => {
    if (catId === 'all') return projects.length;
    return projects.filter((p) => p.category === catId).length;
  };

  return (
    <section id="our-works" className="py-20 md:py-28 bg-[#FAF8F5] border-t border-[#E8E2D8]/80">
      <div id="work" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full mb-3 border border-blue-100">
            <Layers className="w-3.5 h-3.5" />
            <span>Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
            Our Works
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-stone-600 leading-relaxed">
            Explore our latest graphic designs, high-retention video edits, and modern web applications crafted for real business growth.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const count = getCategoryCount(cat.id);
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-105'
                    : 'bg-white text-stone-600 hover:text-stone-900 hover:bg-stone-50 border border-[#E8E2D8]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-stone-400'}`} />
                <span>{cat.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                    isActive
                      ? 'bg-blue-700/70 text-white'
                      : 'bg-stone-100 text-stone-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="py-20 text-center text-stone-400">Loading portfolio works...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-2xl border border-[#E8E2D8] max-w-md mx-auto p-8 shadow-xs">
            <p className="text-stone-500 font-medium text-sm">
              No projects added in this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project) => {
              const isVideo = project.category === 'video-editing';
              const isWeb = project.category === 'web-development';

              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group relative bg-white rounded-2xl overflow-hidden border border-[#E8E2D8] shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 cursor-pointer flex flex-col"
                >
                  {/* Thumbnail Container */}
                  <div className="relative w-full aspect-[4/3] bg-stone-100 overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Gradient Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-blue-600 px-3 py-1.5 rounded-full shadow-sm">
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    {/* Video Play Badge */}
                    {isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-12 h-12 rounded-full bg-white/95 shadow-md flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-full bg-white/95 text-stone-800 shadow-xs border border-white/50">
                        {project.category.replace('-', ' ')}
                      </span>
                    </div>

                    {/* Web indicator badge */}
                    {isWeb && project.liveDemoUrl && (
                      <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-semibold text-blue-700 bg-blue-50/95 border border-blue-200 px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          <span>Live Site</span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {project.client && (
                        <div className="text-[11px] font-semibold text-blue-600 tracking-wide uppercase mb-1">
                          {project.client}
                        </div>
                      )}
                      <h3 className="font-bold text-base sm:text-lg text-stone-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-stone-500 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags */}
                    {project.tags && project.tags.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-medium text-stone-500 bg-[#FAF8F5] px-2.5 py-0.5 rounded-md border border-[#E8E2D8]/60"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Lightbox/Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
