import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Check,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { AGENCY_INFO } from '@/lib/constants';

export const metadata = {
  title: 'Our Services | SmartRise Studio',
  description:
    'Website Design & Development, High-Retention Video Editing, Graphic Design Solutions, and Digital Marketing & Social Media Management built to grow your business online.',
};

export default function ServicesPage() {
  const buildWhatsAppUrl = (message: string) =>
    `https://wa.me/88${AGENCY_INFO.whatsappNumber.replace(/^0+/, '')}?text=${encodeURIComponent(
      `Hello SmartRise Studio! ${message}`
    )}`;

  const services = [
    {
      id: 'web-development',
      title: 'Website Design & Development',
      tagline: 'Lightning-Fast, Mobile-First Websites Built to Convert',
      description:
        'Stop losing buyers in slow inbox replies. We build sleek, mobile-first business websites and landing pages engineered with Next.js and Tailwind CSS for speed, SEO visibility, and 24/7 conversions.',
      deliverables: [
        'Custom Agency, Corporate & Service Websites',
        'High-Converting Landing Pages & Funnels',
        'E-Commerce Storefronts & Product Catalogs',
        'Mobile-First Responsive UI & Clean Architecture',
        'On-Page SEO Setup, Speed Optimization & CMS',
      ],
      whatsappMsg: 'I would like to discuss building a modern website for my business.',
    },
    {
      id: 'video-editing',
      title: 'Video Editing Services',
      tagline: 'High-Retention Reels, Shorts & Brand Commercials',
      description:
        'Turn raw clips or product shots into fast-paced, scroll-stopping Reels and promos. We combine 3-second visual hooks, motion graphics, kinetic captions, and crisp sound design to hold viewer attention.',
      deliverables: [
        'Facebook Reels, Instagram Reels & YouTube Shorts',
        'Motion Graphics & Kinetic Typography Explainers',
        'Long-Form YouTube Storytelling & Pacing',
        'Product Promos & Paid Ad Video Variations',
        'Custom Sound Design, SFX & Color Grading',
      ],
      whatsappMsg: 'I would like to discuss Video Editing Services for my content.',
    },
    {
      id: 'graphic-design',
      title: 'Graphic Design Solutions',
      tagline: 'Brand Identities, Social Creatives & High-Converting Ad Visuals',
      description:
        'We design clean, scroll-stopping visual assets that establish instant credibility, unify your brand look, and improve click-through rates across social media and web.',
      deliverables: [
        'Logo & Complete Visual Identity Systems',
        'Social Media Posts & Carousel Storytelling',
        'Performance Marketing Ad Creatives',
        'Website Hero Banners & Promotional Graphics',
        'Print-Ready Packaging & Brand Collateral',
      ],
      whatsappMsg: 'I am interested in Graphic Design Solutions for my brand.',
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing & Social Media Management',
      tagline: 'Social Media Management, Targeted Ad Campaigns & Measurable Growth',
      description:
        'Random boosting wastes budget, and an inconsistent page costs trust. We manage your social media presence and connect your creatives, Reels, and website into a tracked growth system to drive qualified leads and steady sales.',
      deliverables: [
        'Complete Social Media Management & Content Calendar',
        'Facebook & Instagram Paid Ad Campaign Setup',
        'Increase Website Traffic & Targeted Visitor Growth',
        'YouTube Video SEO (Organic & Paid)',
        'Meta Pixel & Conversion Tracking Integration',
        'Audience Research & Retargeting Funnels',
        'Monthly Performance Audits & Ad Optimization',
      ],
      whatsappMsg:
        'I am interested in Digital Marketing & Social Media Management for my business.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-10 sm:pb-14">
        {/* Hero Section */}
        <section className="pb-12 sm:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-stone-950 tracking-tight leading-[1.12]">
                Everything Your Brand Needs to{' '}
                <span className="text-[#044DF2]">Stand Out &amp; Scale</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
                You focus on running your business—we take care of growing it online.
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Service Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-7 sm:space-y-9">
            {services.map((svc) => (
              <article
                key={svc.id}
                id={svc.id}
                className="scroll-mt-28 group bg-white rounded-[28px] sm:rounded-[32px] border border-[#E8E2D8] hover:border-[#044DF2]/40 overflow-hidden shadow-[0_10px_35px_-18px_rgba(7,19,43,0.12)] hover:shadow-[0_24px_55px_-18px_rgba(7,19,43,0.16)] transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Left Column: Service Overview */}
                  <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-1 rounded-full bg-[#044DF2] mb-5 transition-all duration-300 group-hover:w-14" />

                      <h2 className="text-2xl sm:text-[2rem] font-extrabold text-stone-950 tracking-tight leading-[1.18]">
                        {svc.title}
                      </h2>
                      <p className="text-sm sm:text-[15px] font-semibold text-[#044DF2] mt-2 mb-4">
                        {svc.tagline}
                      </p>
                      <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl">
                        {svc.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-stone-100 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(svc.whatsappMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#044DF2] hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all active:scale-95 shadow-[0_8px_20px_-8px_rgba(4,77,242,0.55)]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Discuss on WhatsApp</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>

                      <a
                        href={buildWhatsAppUrl(
                          `I would like a free 5-minute audit related to ${svc.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#FAF8F5] hover:bg-stone-100 text-stone-900 border border-[#E8E2D8] hover:border-stone-300 font-semibold text-sm px-5 py-3 rounded-full transition-all"
                      >
                        <span>Request Free Audit</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Full-Height Logo Navy Panel (#07132B) */}
                  <div className="lg:col-span-5 bg-[#07132B] text-white p-7 sm:p-10 lg:p-11 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10">
                    <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-white/15">
                      <span className="w-2 h-2 rounded-full bg-[#1D6BFF] shrink-0" />
                      <h3 className="font-geist font-bold text-white text-xs uppercase tracking-widest">
                        What&apos;s Included
                      </h3>
                    </div>

                    <ul className="divide-y divide-white/[0.08]">
                      {svc.deliverables.map((item, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 text-sm text-slate-200 leading-snug"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#044DF2]/25 border border-[#1D6BFF]/40 text-[#60A5FA] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
