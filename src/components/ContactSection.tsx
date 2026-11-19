'use client';

import React, { useState } from 'react';
import { AGENCY_INFO } from '@/lib/constants';
import {
  MessageCircle,
  Facebook,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

export default function ContactSection() {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FAF8F5] border-t border-[#E8E2D8]/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full mb-3 border border-blue-100">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect With Us</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
            Let&apos;s Build Something Great Together
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Ready to start a project or need quick consultation? Reach out directly through any of our channels below for instant response.
          </p>
        </div>

        {/* 3 Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. WhatsApp */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8E2D8] shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between text-left group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 fill-emerald-600/20" />
              </div>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                Instant Chat
              </span>
              <h3 className="text-xl font-bold text-stone-900 mt-1 mb-2">
                WhatsApp
              </h3>
              <p className="text-xs text-stone-500 mb-4">
                Fastest way to get in touch. Text or call us directly.
              </p>
              <div className="flex items-center justify-between bg-[#FAF8F5] p-2.5 rounded-lg border border-[#E8E2D8] mb-5">
                <span className="text-sm font-semibold font-mono text-stone-800">
                  {AGENCY_INFO.whatsappNumber}
                </span>
                <button
                  onClick={() => handleCopy(AGENCY_INFO.whatsappNumber, 'whatsapp')}
                  className="p-1 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
                  title="Copy number"
                >
                  {copiedType === 'whatsapp' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <a
              href={AGENCY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-3 px-4 rounded-xl shadow-xs transition-colors"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* 2. Facebook Page */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8E2D8] shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between text-left group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Facebook className="w-6 h-6 fill-blue-600/20" />
              </div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                Official Page
              </span>
              <h3 className="text-xl font-bold text-stone-900 mt-1 mb-2">
                Facebook
              </h3>
              <p className="text-xs text-stone-500 mb-4">
                Follow our official page, updates, and chat via Messenger.
              </p>
              <div className="flex items-center justify-between bg-[#FAF8F5] p-2.5 rounded-lg border border-[#E8E2D8] mb-5">
                <span className="text-sm font-semibold text-stone-800 truncate">
                  @SmartRiseStudioo
                </span>
                <span className="text-xs text-stone-400">FB Page</span>
              </div>
            </div>

            <a
              href={AGENCY_INFO.facebookPage}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 px-4 rounded-xl shadow-xs transition-colors"
            >
              <span>Visit Facebook Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* 3. Email */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8E2D8] shadow-xs hover:shadow-xl hover:border-indigo-300 transition-all duration-300 flex flex-col justify-between text-left group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                Official Inquiries
              </span>
              <h3 className="text-xl font-bold text-stone-900 mt-1 mb-2">
                Email
              </h3>
              <p className="text-xs text-stone-500 mb-4">
                Send formal project briefs and inquiries directly.
              </p>
              <div className="flex items-center justify-between bg-[#FAF8F5] p-2.5 rounded-lg border border-[#E8E2D8] mb-5">
                <span className="text-xs font-semibold text-stone-800 truncate">
                  {AGENCY_INFO.email}
                </span>
                <button
                  onClick={() => handleCopy(AGENCY_INFO.email, 'email')}
                  className="p-1 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copiedType === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <a
              href={`mailto:${AGENCY_INFO.email}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm py-3 px-4 rounded-xl shadow-xs transition-colors"
            >
              <span>Send An Email</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
