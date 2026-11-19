import Navbar from '@/components/Navbar';
import HeroBannerSlider from '@/components/HeroBannerSlider';
import PortfolioSection from '@/components/PortfolioSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        {/* Main Hero 1920x786 Banner Slider with Clickable CTAs */}
        <HeroBannerSlider />
        <PortfolioSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
