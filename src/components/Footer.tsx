import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AGENCY_INFO } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF8F5] pb-10 sm:pb-14 pt-4 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Background Shape (Graphy Style Floating Card Container) */}
        <div className="rounded-[28px] sm:rounded-[36px] bg-white border border-stone-200/90 p-8 sm:p-12 lg:p-14 shadow-sm relative overflow-hidden text-stone-600">
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-50/60 via-stone-50/30 to-transparent rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-sky-50/40 via-stone-50/20 to-transparent rounded-full blur-2xl pointer-events-none" />

          {/* Main 4-Column Layout (Graphy Minimal Style) */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12">
          {/* Brand Info & Mission (Left Side - 5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 group">
                <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-stone-200 bg-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Image
                    src={AGENCY_INFO.logo}
                    alt={AGENCY_INFO.name}
                    fill
                    className="object-contain p-0.5"
                  />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-stone-900 group-hover:text-blue-600 transition-colors">
                  {AGENCY_INFO.name}
                </span>
              </Link>

              <p className="mt-4 text-xs sm:text-sm text-stone-500 leading-relaxed max-w-sm">
                SmartRise Studio empowers ambitious businesses to transform ideas into scroll-stopping visuals, cinematic video reels, and high-converting modern websites.
              </p>
            </div>

            {/* Social Icons Row (Matching reference minimal icons) */}
            <div className="flex items-center gap-4 mt-6 text-stone-700">
              {/* Facebook */}
              <a
                href={AGENCY_INFO.facebookPage || 'https://www.facebook.com/SmartRiseStudioo/'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Page"
                className="w-8 h-8 rounded-full border border-stone-200 hover:border-stone-900 flex items-center justify-center hover:text-stone-950 hover:bg-stone-50 transition-all active:scale-95"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={AGENCY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Contact"
                className="w-8 h-8 rounded-full border border-stone-200 hover:border-stone-900 flex items-center justify-center hover:text-stone-950 hover:bg-stone-50 transition-all active:scale-95"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-stone-200 hover:border-stone-900 flex items-center justify-center hover:text-stone-950 hover:bg-stone-50 transition-all active:scale-95"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-stone-200 hover:border-stone-900 flex items-center justify-center hover:text-stone-950 hover:bg-stone-50 transition-all active:scale-95"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-8 h-8 rounded-full border border-stone-200 hover:border-stone-900 flex items-center justify-center hover:text-stone-950 hover:bg-stone-50 transition-all active:scale-95"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links Columns (Right Side - 7 columns: Services, Explore, Connect) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Services */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <Link href="/services#graphic-design" className="hover:text-blue-600 transition-colors">
                    Graphic Design
                  </Link>
                </li>
                <li>
                  <Link href="/services#video-editing" className="hover:text-blue-600 transition-colors">
                    Video Editing
                  </Link>
                </li>
                <li>
                  <Link href="/services#web-development" className="hover:text-blue-600 transition-colors">
                    Website Design
                  </Link>
                </li>
                <li>
                  <Link href="/services#digital-marketing" className="hover:text-blue-600 transition-colors">
                    Digital Marketing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Explore */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-4">
                Explore
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <Link href="/" className="hover:text-blue-600 transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/our-works" className="hover:text-blue-600 transition-colors">
                    Our Works
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-blue-600 transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-blue-600 transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-4">
                Connect
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <a
                    href={AGENCY_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 transition-colors"
                  >
                    WhatsApp Chat
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${AGENCY_INFO.email}`}
                    className="hover:text-blue-600 transition-colors truncate block"
                  >
                    {AGENCY_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={AGENCY_INFO.facebookPage || 'https://www.facebook.com/SmartRiseStudioo/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 transition-colors"
                  >
                    Facebook Page
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-blue-600 transition-colors font-semibold text-blue-600">
                    Request Free Audit
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="relative z-10 pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>
            &copy; {currentYear} {AGENCY_INFO.name}. All rights reserved.
          </p>
          <p className="font-medium text-stone-400">
            Your Growth, Our Mission.
          </p>
        </div>
      </div>
    </div>
  </footer>
  );
}
