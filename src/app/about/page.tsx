import React from 'react';
import Navbar from '@/components/Navbar';
import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Us | SmartRise Studio',
  description:
    'Your Business, Our Digital Responsibility. Learn how SmartRise Studio brings branding, graphic design, video editing, web development, and digital marketing together under one roof.',
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900">
      <Navbar />
      <main className="flex-1 pt-28 sm:pt-36 pb-10 sm:pb-14">
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}
