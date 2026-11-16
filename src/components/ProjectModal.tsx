'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { PortfolioItem } from '@/types/portfolio';
import { AGENCY_INFO } from '@/lib/constants';
import {
  X,
  ExternalLink,
  MessageCircle,
  Palette,
  Film,
  Globe,
  Tag,
  Building,
} from 'lucide-react';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  // Extract YouTube embed URL if valid
  const getEmbedUrl = (url?: string) => {
    if (!url) return null;
    try {
      if (url.includes('youtube.com/watch?v=')) {
        const id = url.split('v=')[1]?.split('&')[0];
        return `https://www.youtube.com/embed/${id}?autoplay=1`;
      }
      if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1]?.split('?')[0];
        return `https://www.youtube.com/embed/${id}?autoplay=1`;
      }
      if (url.includes('youtube.com/embed/')) {
        return url;
      }
      return url;
    } catch {
      return url;
    }
  };

  const embedUrl = getEmbedUrl(project.videoUrl);

  const getCategoryDetails = () => {
    switch (project.category) {
      case 'graphic-design':
        return {
          label: 'Graphic Design',
          icon: <Palette className="w-4 h-4 text-pink-600" />,
          color: 'bg-pink-50 text-pink-700 border-pink-100',
        };
      case 'video-editing':
        return {
          label: 'Video Editing',
          icon: <Film className="w-4 h-4 text-purple-600" />,
          color: 'bg-purple-50 text-purple-700 border-purple-100',
        };
      case 'web-development':
        return {
          label: 'Web Development',
          icon: <Globe className="w-4 h-4 text-blue-600" />,
          color: 'bg-blue-50 text-blue-700 border-blue-100',
        };
    }
  };

  const cat = getCategoryDetails();

  const getWhatsAppMessageUrl = () => {
    const text = encodeURIComponent(
      `Hello SmartRise Studio! I saw your project "${project.title}" on your portfolio and I would like to get something similar for my business.`
    );
    return `https://wa.me/88${AGENCY_INFO.whatsappNumber.replace(/^0+/, '')}?text=${text}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-white">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${cat.color}`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </span>
            {project.client && (
              <span className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                <Building className="w-3.5 h-3.5 text-slate-400" />
                <span>{project.client}</span>
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Main Media Showcase */}
          {project.category === 'video-editing' && embedUrl ? (
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black shadow-inner">
              <iframe
                src={embedUrl}
                title={project.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : project.category === 'web-development' ? (
            /* Browser mockup frame */
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md bg-white">
              <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="bg-white px-4 py-0.5 rounded-md text-[11px] font-mono text-slate-500 border border-slate-200 max-w-xs truncate">
                  {project.liveDemoUrl || 'smartrisestudio.com/preview'}
                </div>
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>Visit Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="w-12" />
                )}
              </div>
              <div className="relative w-full h-[320px] sm:h-[420px] bg-slate-50">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-contain sm:object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 850px"
                />
              </div>
            </div>
          ) : (
            /* Graphic Design Lightbox Image */
            <div className="relative w-full max-h-[500px] min-h-[300px] rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
              <Image
                src={project.imageUrl}
                alt={project.title}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[500px] object-contain rounded-lg"
                priority
              />
            </div>
          )}

          {/* Details & Copy */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {project.title}
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {project.description}
            </p>

            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Tag className="w-3.5 h-3.5 text-slate-400" />
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-5 py-4 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500 text-center sm:text-left">
            Interested in results like this for your brand?
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {project.category === 'web-development' && project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={getWhatsAppMessageUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>Discuss via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
