import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { AGENCY_INFO } from '@/lib/constants';

export default function AboutSection() {
  return (
    <div className="bg-[#FAF8F5] text-stone-900">
      {/* Hero Section */}
      <section className="pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-stone-950 tracking-tight leading-[1.12]">
              About <span className="text-[#044DF2]">SmartRise Studio</span>
            </h1>

            <p className="mt-5 text-base sm:text-xl font-semibold text-stone-700 leading-relaxed max-w-2xl mx-auto">
              Your Business, Our Digital Responsibility.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-7 sm:space-y-9">
          {/* Split Story & One Partner Card */}
          <article className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E8E2D8] overflow-hidden shadow-[0_10px_35px_-18px_rgba(7,19,43,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left White Panel: Story */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                <div className="w-10 h-1 rounded-full bg-[#044DF2] mb-6" />

                <div className="space-y-4 text-stone-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Running a business takes time, focus, and dedication. From managing daily
                    operations to serving customers, business owners already have a lot on their
                    plates.
                  </p>
                  <p className="text-stone-950 font-medium text-base sm:text-lg">
                    That&apos;s where <strong className="font-bold text-stone-950">SmartRise Studio</strong> comes in.
                  </p>
                  <p>
                    We believe business owners should focus on what they do best — running and
                    growing their businesses — while we take care of everything they need to succeed
                    online.
                  </p>
                  <p>
                    From creative branding and graphic design to video editing, website development,
                    and digital marketing, we bring all your digital needs together under one roof.
                  </p>
                </div>
              </div>

              {/* Right Logo Navy Panel (#07132B): One Partner. Everything Digital. */}
              <div className="lg:col-span-5 bg-[#07132B] text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10">
                <div className="w-10 h-1 rounded-full bg-[#1D6BFF] mb-6" />

                <h2 className="font-geist text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.18] text-white mb-5">
                  One Partner.
                  <span className="block text-[#1D6BFF]">Everything Digital.</span>
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  <p>
                    Instead of working with multiple providers for different digital services, you
                    get one dedicated creative partner who understands your business and helps build
                    its online presence.
                  </p>
                  <p>
                    We don&apos;t just create digital assets. We help businesses build a stronger
                    identity, connect with their audience, and create opportunities for growth.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Mission & Vision Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9">
            <article className="group bg-white rounded-[28px] sm:rounded-[32px] border border-[#E8E2D8] hover:border-[#044DF2]/40 p-7 sm:p-10 shadow-[0_10px_35px_-18px_rgba(7,19,43,0.12)] hover:shadow-[0_24px_55px_-18px_rgba(7,19,43,0.16)] transition-all duration-300">
              <div className="w-10 h-1 rounded-full bg-[#044DF2] mb-5 transition-all duration-300 group-hover:w-14" />
              <h2 className="font-geist text-2xl sm:text-[1.85rem] font-extrabold text-stone-950 tracking-tight mb-4">
                Our Mission
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                To make digital growth simpler and more accessible for businesses by providing
                creative, reliable, and result-focused solutions — all in one place.
              </p>
            </article>

            <article className="group bg-white rounded-[28px] sm:rounded-[32px] border border-[#E8E2D8] hover:border-[#044DF2]/40 p-7 sm:p-10 shadow-[0_10px_35px_-18px_rgba(7,19,43,0.12)] hover:shadow-[0_24px_55px_-18px_rgba(7,19,43,0.16)] transition-all duration-300">
              <div className="w-10 h-1 rounded-full bg-[#044DF2] mb-5 transition-all duration-300 group-hover:w-14" />
              <h2 className="font-geist text-2xl sm:text-[1.85rem] font-extrabold text-stone-950 tracking-tight mb-4">
                Our Vision
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                To become a trusted digital growth partner for businesses worldwide, helping them
                turn their ideas into impactful digital experiences.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-4 text-center">
        <h2 className="font-geist text-2xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight text-stone-950 leading-[1.15]">
          You Handle the Business.{' '}
          <span className="block sm:inline text-[#044DF2]">
            We&apos;ll Handle the Digital.
          </span>
        </h2>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={AGENCY_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#044DF2] hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all active:scale-95 shadow-[0_8px_20px_-8px_rgba(4,77,242,0.55)]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Discuss on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 bg-white hover:bg-stone-100 text-stone-900 border border-[#E8E2D8] hover:border-stone-300 font-semibold text-sm px-6 py-3 rounded-full transition-all"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
