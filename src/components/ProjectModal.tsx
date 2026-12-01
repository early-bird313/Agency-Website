'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PortfolioItem } from '@/types/portfolio';
import { extractGoogleDriveFileId, extractYouTubeId } from '@/lib/portfolio';
import { X } from 'lucide-react';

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
    const ytId = extractYouTubeId(url);
    if (ytId) {
      return `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;
    }
    const driveId = extractGoogleDriveFileId(url);
    if (driveId) {
      return `https://drive.google.com/file/d/${driveId}/preview`;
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
  const [detectedOrientation, setDetectedOrientation] = useState<
    'vertical' | 'landscape' | null
  >(null);

  useEffect(() => {
    setDetectedOrientation(null);
  }, [project?.id]);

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
  const isVerticalHint = Boolean(
    /youtube\.com\/shorts\//i.test(project.videoUrl || '') ||
      /\b(reel|reels|short|shorts|9:16|vertical)\b/i.test(
        `${project.title} ${(project.tags || []).join(' ')}`
      )
  );
  const isVerticalVideo = detectedOrientation
    ? detectedOrientation === 'vertical'
    : isVerticalHint;
  const embedUrl = isDirectVideo ? project.videoUrl : getEmbedUrl(project.videoUrl);

  // Full-viewport clean video player lightbox without tags, footer, or vertical clipping
  if (project.category === 'video-editing') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/85 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <button
          type="button"
          onClick={onClose}
          className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
          aria-label="Close video player"
        >
          <X className="w-5 h-5" />
        </button>

        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: isVerticalVideo
              ? 'min(92vw, calc(86vh * 9 / 16), 440px)'
              : 'min(92vw, calc(84vh * 16 / 9), 980px)',
          }}
          className={`relative rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/15 ${
            isVerticalVideo ? 'aspect-[9/16]' : 'aspect-video'
          }`}
        >
          {embedUrl ? (
            isDirectVideo ? (
              <video
                src={embedUrl}
                controls
                autoPlay
                playsInline
                onLoadedMetadata={(e) => {
                  const { videoWidth, videoHeight } = e.currentTarget;
                  if (videoWidth && videoHeight) {
                    setDetectedOrientation(
                      videoHeight > videoWidth ? 'vertical' : 'landscape'
                    );
                  }
                }}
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
            )
          ) : (
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              unoptimized
              className="object-contain"
            />
          )}
        </div>
      </div>
    );
  }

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
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#E8E2D8] bg-white">
          <h2 className="text-lg sm:text-xl font-extrabold text-stone-950 leading-snug truncate">
            {project.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5 bg-[#FAF8F5]/50">
          {project.category === 'web-development' ? (
            <div className="rounded-2xl overflow-hidden border border-[#E8E2D8] shadow-md bg-white">
              <div className="relative w-full h-[320px] sm:h-[420px] bg-stone-50">
                <Image
                  src={project.fullScreenshotUrl || project.imageUrl}
                  alt={project.title}
                  fill
                  unoptimized
                  className="object-contain sm:object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 850px"
                />
              </div>
            </div>
          ) : (
            <div className="relative w-full max-h-[68vh] min-h-[280px] rounded-2xl overflow-hidden bg-[#070D1E] border border-[#E8E2D8] flex items-center justify-center p-2 sm:p-4">
              <Image
                src={project.imageUrl}
                alt={project.title}
                width={1200}
                height={900}
                unoptimized
                className="w-auto max-w-full h-auto max-h-[62vh] object-contain rounded-xl"
                priority
              />
            </div>
          )}

          {project.description && (
            <div className="bg-white rounded-2xl border border-[#E8E2D8] p-5 sm:p-6">
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
