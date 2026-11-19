import React from 'react';
import Navbar from '@/components/Navbar';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Us | SmartRise Studio',
  description: 'Learn about SmartRise Studio - Helping Businesses Grow Online with design, video, and web solutions.',
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1 pt-24">
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
