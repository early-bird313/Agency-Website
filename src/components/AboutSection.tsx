import React from 'react';
import { AGENCY_INFO } from '@/lib/constants';
import { Palette, Film, Globe, Zap, Target, Users } from 'lucide-react';

export default function AboutSection() {
  const capabilities = [
    {
      icon: Palette,
      title: 'Graphic Design',
      color: 'bg-pink-50 text-pink-600 border-pink-100',
      description:
        'Attention-grabbing social media banners, marketing campaign creatives, and brand identity systems that establish visual credibility.',
    },
    {
      icon: Film,
      title: 'Video Editing',
      color: 'bg-purple-50 text-purple-600 border-purple-100',
      description:
        'High-retention Reels, TikToks, YouTube long-form content, and promotional videos with dynamic sound design and modern motion graphics.',
    },
    {
      icon: Globe,
      title: 'Web Development',
      color: 'bg-blue-50 text-blue-600 border-blue-100',
      description:
        'Clean, responsive, lightning-fast landing pages and business websites engineered for seamless user experience and client acquisition.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#FAF8F5] border-t border-[#E8E2D8]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full mb-3 border border-blue-100">
            <span>About Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Built for Modern Businesses That Want Real Growth
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            {AGENCY_INFO.name} was founded on one clear premise: <span className="font-semibold text-stone-900">&ldquo;{AGENCY_INFO.slogan}&rdquo;</span>. We bridge the gap between creative visual artistry and measurable business outcomes.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-[#E8E2D8] bg-white hover:border-blue-200 hover:shadow-xl transition-all duration-300 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 ${item.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Highlights / Why Us */}
        <div className="mt-16 bg-[#0A1128] text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-lg">
            <h3 className="text-2xl font-bold tracking-tight mb-2">
              Ready to elevate your online presence?
            </h3>
            <p className="text-stone-300 text-sm">
              Whether you need high-performing ad creatives, dynamic video editing, or a brand new website — we are here to bring your vision to life.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-200 backdrop-blur-xs">
              <Zap className="w-4 h-4 text-blue-400" />
              <span>Fast Turnaround</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-200 backdrop-blur-xs">
              <Target className="w-4 h-4 text-emerald-400" />
              <span>Conversion-Driven</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-200 backdrop-blur-xs">
              <Users className="w-4 h-4 text-purple-400" />
              <span>Dedicated Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
