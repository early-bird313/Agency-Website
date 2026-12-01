'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { PortfolioItem } from '@/types/portfolio';
import { buildWhatsAppUrl } from '@/lib/portfolio';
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

function isDirectVideoFile(url: string): boolean {
  return /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(url);
}

function getEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    if (url.includes('youtube.com/watch?v=')) {
      const id = url.split('v=')[1]?.split('&')[0];
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : url;
    }
    if (url.includes('youtube.com/shorts/')) {
      const id = url.split('youtube.com/shorts/')[1]?.split(/[?/&]/)[0];
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : url;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : url;
    }
    if (url.includes('vimeo.com/') && !url.includes('player.vimeo.com')) {
      const id = url.split('vimeo.com/')[1]?.split(/[?/#]/)[0];
      return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : url;
    }
    return url;
  } catch {
    return url;
  }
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

  const isDirectVideo = project.videoUrl ? isDirectVideoFile(project.videoUrl) : false;
  const isVerticalShort = Boolean(
    project.videoUrl && /youtube\.com\/shorts\//i.test(project.videoUrl)
  );
  const embedUrl = isDirectVideo ? project.videoUrl : getEmbedUrl(project.videoUrl);

  const getCategoryDetails = () => {
    switch (project.category) {
      case 'graphic-design':
        return {
          label: 'Graphic Design',
          icon: <Palette className="w-4 h-4 text-blue-600" />,
          color: 'bg-blue-50 text-blue-700 border-blue-200',
        };
      case 'video-editing':
        return {
          label: 'Video Editing',
          icon: <Film className="w-4 h-4 text-indigo-600" />,
          color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        };
      case 'web-development':
        return {
          label: 'Website Design',
          icon: <Globe className="w-4 h-4 text-blue-600" />,
          color: 'bg-blue-50 text-blue-700 border-blue-200',
        };
    }
  };

  const cat = getCategoryDetails();
  const whatsappUrl = buildWhatsAppUrl(
    `I saw your project "${project.title}" on your portfolio and I would like to get something similar for my business.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-[#E8E2D8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#E8E2D8] bg-white">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${cat.color}`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </span>
            {project.client && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-stone-500 font-semibold">
                <Building className="w-3.5 h-3.5 text-stone-400" />
                <span>{project.client}</span>
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6 bg-[#FAF8F5]/50">
          {/* Main Media Showcase */}
          {project.category === 'video-editing' ? (
            embedUrl ? (
              <div
                className={`relative rounded-2xl overflow-hidden bg-stone-950 shadow-lg border border-stone-800 ${
                  isVerticalShort
                    ? 'w-full max-w-[320px] sm:max-w-[340px] aspect-[9/16] mx-auto'
                    : 'w-full aspect-video'
                }`}
              >
                {isDirectVideo ? (
                  <video
                    src={embedUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <iframe
                    src={embedUrl}
                    title={project.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            ) : (
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-stone-950 border border-stone-800">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-contain"
                />
              </div>
            )
          ) : project.category === 'web-development' ? (
            <div className="rounded-2xl overflow-hidden border border-[#E8E2D8] shadow-md bg-white">
              <div className="relative w-full h-[320px] sm:h-[420px] bg-stone-50">
                <Image
                  src={project.fullScreenshotUrl || project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-contain sm:object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 850px"
                />
              </div>
            </div>
          ) : (
            /* Graphic Design Lightbox Image */
            <div className="relative w-full max-h-[540px] min-h-[280px] rounded-2xl overflow-hidden bg-[#070D1E] border border-[#E8E2D8] flex items-center justify-center p-2 sm:p-4">
              <Image
                src={project.imageUrl}
                alt={project.title}
                width={1200}
                height={900}
                className="w-auto max-w-full h-auto max-h-[490px] object-contain rounded-xl"
                priority
              />
            </div>
          )}

          {/* Details & Copy */}
          <div className="bg-white rounded-2xl border border-[#E8E2D8] p-5 sm:p-6 space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-950 leading-snug">
              {project.title}
            </h2>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              {project.description}
            </p>

            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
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
        </div>

        {/* Modal Footer Actions */}
        <div className="px-5 sm:px-6 py-4 border-t border-[#E8E2D8] bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-stone-500 text-center sm:text-left font-medium">
            Interested in results like this for your brand?
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {project.category === 'web-development' && project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-stone-700 bg-white border border-[#E8E2D8] hover:bg-stone-50 transition-colors"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all active:scale-95"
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
