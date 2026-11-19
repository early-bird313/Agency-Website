import Navbar from '@/components/Navbar';
import PortfolioSection from '@/components/PortfolioSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Our Works | SmartRise Studio Portfolio',
  description: 'Explore our selected projects across Graphic Design, Video Editing, and Website Development.',
};

export default function OurWorksPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1 pt-24">
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
