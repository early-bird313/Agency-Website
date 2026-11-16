import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AGENCY_INFO } from '@/lib/constants';
import { ArrowUp, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-100">
          {/* Brand info */}
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-slate-100 bg-white flex items-center justify-center">
              <Image
                src={AGENCY_INFO.logo}
                alt={AGENCY_INFO.name}
                fill
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <span className="font-bold text-slate-900 tracking-tight text-base">
                {AGENCY_INFO.name}
              </span>
              <p className="text-xs text-slate-500 font-medium -mt-0.5">
                {AGENCY_INFO.slogan}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-500">
            <a href="#work" className="hover:text-blue-600 transition-colors">
              Portfolio
            </a>
            <a href="#about" className="hover:text-blue-600 transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">
              Contact
            </a>
            <a
              href={AGENCY_INFO.facebookPage}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors"
            >
              Facebook
            </a>
            <a
              href={AGENCY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 transition-colors"
            >
              WhatsApp
            </a>
          </div>

          {/* Back to top */}
          <a
            href="#"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Bottom copyright & admin access */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {AGENCY_INFO.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-slate-300">|</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-700 transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
