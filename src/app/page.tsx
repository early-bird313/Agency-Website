import Navbar from '@/components/Navbar';
import HeroBannerSlider from '@/components/HeroBannerSlider';
import PortfolioSection from '@/components/PortfolioSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1">
        {/* Full-width 1024x434 (1920x786 responsive) Banner Slider Edge-to-Edge */}
        <HeroBannerSlider />
        
        {/* Dedicated "Our Works" section directly under the banner on the homepage */}
        <PortfolioSection />
        
        {/* Quick Contact section */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
