import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Globe,
  Film,
  Palette,
  TrendingUp,
  CheckCircle2,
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
      icon: Globe,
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
      icon: Film,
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
      icon: Palette,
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
      icon: TrendingUp,
      tagline: 'Social Media Management, Targeted Ad Campaigns & Measurable Growth',
      description:
        'Random boosting wastes budget, and an inconsistent page costs trust. We manage your social media presence and connect your creatives, Reels, and website into a tracked growth system to drive qualified leads and steady sales.',
      deliverables: [
        'Complete Social Media Management & Content Calendar',
        'Facebook & Instagram Paid Ad Campaign Setup',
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

      <main className="flex-1 pt-28 sm:pt-32 pb-10 sm:pb-14">
        {/* Hero Section */}
        <section className="pb-12 sm:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-stone-950 tracking-tight leading-[1.12]">
                Everything Your Brand Needs to{' '}
                <span className="text-blue-600">Stand Out &amp; Scale</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
                You focus on running your business—we take care of growing it online.
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Service Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-7 sm:space-y-8">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <article
                  key={svc.id}
                  id={svc.id}
                  className="scroll-mt-28 bg-white rounded-[28px] border border-[#E8E2D8] hover:border-blue-300/90 p-7 sm:p-10 lg:p-12 shadow-xs hover:shadow-[0_22px_50px_-15px_rgba(7,19,43,0.12)] transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left Column: Service Overview */}
                    <div className="lg:col-span-7">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#044DF2] border border-blue-200/70 flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6" />
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 tracking-tight">
                        {svc.title}
                      </h2>
                      <p className="text-sm sm:text-base font-semibold text-blue-600 mt-1.5 mb-4">
                        {svc.tagline}
                      </p>
                      <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-7 max-w-xl">
                        {svc.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={buildWhatsAppUrl(svc.whatsappMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all active:scale-95 shadow-xs"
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
                          className="inline-flex items-center gap-1.5 bg-[#FAF8F5] hover:bg-stone-100 text-stone-800 border border-[#E8E2D8] font-semibold text-sm px-5 py-3 rounded-full transition-all"
                        >
                          <span>Request Free Audit</span>
                        </a>
                      </div>
                    </div>

                    {/* Right Column: Deliverables Checklist (Logo Navy Blue #07132B) */}
                    <div className="lg:col-span-5 w-full bg-[#07132B] text-white p-6 sm:p-8 rounded-2xl border border-white/10 shadow-md">
                      <div className="mb-5 pb-3.5 border-b border-white/15">
                        <h3 className="font-geist font-bold text-white text-xs uppercase tracking-widest">
                          What&apos;s Included
                        </h3>
                      </div>
                      <ul className="space-y-3.5">
                        {svc.deliverables.map((item, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2.5 text-sm text-slate-200 leading-snug"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
