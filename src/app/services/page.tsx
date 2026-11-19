import React from 'react';
import Navbar from '@/components/Navbar';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { Palette, Film, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { AGENCY_INFO } from '@/lib/constants';

export const metadata = {
  title: 'Our Services | SmartRise Studio',
  description: 'Graphic Design, High-Retention Video Editing, and Performance Website Development services.',
};

export default function ServicesPage() {
  const services = [
    {
      id: 'graphic-design',
      title: 'Graphic Design Solutions',
      icon: Palette,
      tagline: 'Brand Identities, Social Creatives & Campaign Visuals',
      color: 'bg-pink-50 text-pink-600 border-pink-200',
      description:
        'We design high-converting visual assets that establish brand credibility, capture customer attention, and boost ad performance across social platforms.',
      deliverables: [
        'Logo & Visual Identity Systems',
        'Social Media Posts & Carousel Banners',
        'Performance Marketing Ad Creatives',
        'Product Packaging & Promotional Banners',
        'Print-ready Brand Stationery & Collateral',
      ],
      whatsappMsg: 'I am interested in Graphic Design Solutions for my brand.',
    },
    {
      id: 'video-editing',
      title: 'Video Editing Services',
      icon: Film,
      tagline: 'High-Retention Reels, Shorts & Long-Form YouTube Edits',
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      description:
        'Turn raw footage into viral, scroll-stopping videos. We incorporate dynamic pacing, custom sound design, motion graphics, and color grading to maximize watch time.',
      deliverables: [
        'Instagram Reels, TikToks & YouTube Shorts',
        'Long-form YouTube Video Editing & Storytelling',
        'Brand Commercials & Promotional Ads',
        'Custom Sound Design & Audio Pacing',
        'Dynamic Captions & Motion Graphics Animation',
      ],
      whatsappMsg: 'I would like to discuss Video Editing Services for my content.',
    },
    {
      id: 'web-development',
      title: 'Website Design & Development',
      icon: Globe,
      tagline: 'Lightning-Fast, High-Converting Custom Websites',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      description:
        'Modern, mobile-first web platforms engineered with Next.js and Tailwind CSS for peak speed, search engine visibility, and client conversions.',
      deliverables: [
        'Custom Agency & Corporate Landing Pages',
        'E-Commerce Storefronts & Product Catalogs',
        'Responsive Mobile-First Architecture',
        'SEO Optimization & 95+ Google PageSpeed Score',
        'Free Hosting & Admin CMS Integration',
      ],
      whatsappMsg: 'I would like to discuss building a modern website for my business.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1 pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
              What We Do
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mt-4">
              Tailored Services Designed for Online Growth
            </h1>
            <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
              Every service we offer is engineered with one core objective: helping your business stand out, engage audiences, and generate measurable revenue.
            </p>
          </div>

          {/* Service Cards */}
          <div className="space-y-12 mb-20">
            {services.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.id}
                  id={svc.id}
                  className="bg-white rounded-3xl border border-[#E8E2D8] p-8 sm:p-12 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col lg:flex-row items-start justify-between gap-8"
                >
                  <div className="max-w-xl">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center border mb-6 ${svc.color}`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Service 0{idx + 1}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1 mb-2">
                      {svc.title}
                    </h2>
                    <p className="text-sm font-semibold text-stone-500 mb-4">
                      {svc.tagline}
                    </p>
                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
                      {svc.description}
                    </p>

                    <a
                      href={`https://wa.me/88${AGENCY_INFO.whatsappNumber.replace(/^0+/, '')}?text=${encodeURIComponent(
                        `Hello SmartRise Studio! ${svc.whatsappMsg}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all active:scale-95 shadow-xs"
                    >
                      <span>Discuss on WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="w-full lg:w-96 bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#E8E2D8]/80">
                    <h3 className="font-bold text-stone-900 text-sm uppercase tracking-wider mb-4">
                      What&apos;s Included:
                    </h3>
                    <ul className="space-y-3">
                      {svc.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
