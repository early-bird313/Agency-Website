import React from 'react';
import Navbar from '@/components/Navbar';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Contact Us | SmartRise Studio',
  description: 'Get in touch with SmartRise Studio via WhatsApp, Facebook, or Email for creative and digital services.',
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1 pt-24 pb-12">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
