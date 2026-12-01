import { PortfolioItem } from '@/types/portfolio';

export const AGENCY_INFO = {
  name: 'SmartRise Studio',
  slogan: 'Helping Businesses Grow Online',
  description:
    'We craft high-converting websites, engaging video edits, and impactful graphic designs tailored to scale modern brands and businesses.',
  logo: '/images/logo.jpg',
  whatsappNumber: '01304630918',
  whatsappLink: 'https://wa.me/8801304630918?text=Hello%20SmartRise%20Studio!%20I%20would%20like%20to%20discuss%20a%20project.',
  facebookPage: 'https://www.facebook.com/SmartRiseStudioo/',
  email: 'smartrisestudio@gmail.com',
};

export const INITIAL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'abha-ecommerce',
    title: 'ABHA — Luxury Clothing & Attar E-Commerce Store',
    category: 'web-development',
    description:
      'A refined luxury e-commerce storefront for Panjabi, Jubbah, T-Shirts, and Attar & Oud featuring category showcases, live trending carousel, and seamless shopping experience.',
    imageUrl: '/portfolio/abha-thumb.jpg',
    fullScreenshotUrl: '/portfolio/abha-full.jpg',
    liveDemoUrl: 'https://early-bird313.github.io/Clothing-e-commerece-website/',
    tags: ['E-Commerce', 'Clothing Brand', 'Responsive UI', 'Storefront'],
    client: 'ABHA',
    createdAt: '2026-12-01',
    featured: true,
  },
  {
    id: 'video-veteran-service-reel',
    title: 'Veteran-Operated Home Service Brand Reel',
    category: 'video-editing',
    description:
      'High-retention vertical short-form Reel combining clean motion framing, brand trust callouts, and crisp visual storytelling for social media.',
    imageUrl: '/portfolio/video-veteran-reel.jpg',
    videoUrl: 'https://youtube.com/shorts/NoCUKNWh3WI',
    tags: ['Shorts / Reels', 'Motion Graphics', 'Brand Promo'],
    client: 'Home Service Brand',
    createdAt: '2026-12-01',
    featured: true,
  },
  {
    id: '1',
    title: 'Social Media Growth & Brand Creatives',
    category: 'graphic-design',
    description:
      'High-impact social media banners and marketing ad creatives designed for peak engagement and brand consistency.',
    imageUrl: '/portfolio/post-1.jpg',
    tags: ['Brand Identity', 'Social Media', 'Ad Creatives'],
    client: 'E-commerce Brand',
    createdAt: '2026-11-10',
    featured: true,
  },
  {
    id: '2',
    title: 'Promotional Product Campaign Banner',
    category: 'graphic-design',
    description:
      'Clean, minimalist campaign design with custom typography and product showcase for digital promotions.',
    imageUrl: '/portfolio/post-2.jpg',
    tags: ['Marketing', 'Product Design', 'Visual Hierarchy'],
    client: 'Retail Startup',
    createdAt: '2026-11-08',
    featured: true,
  },
  {
    id: '11',
    title: 'Agency Launch Visual Identity & Carousel Kit',
    category: 'graphic-design',
    description:
      'Cohesive multi-slide Instagram & LinkedIn carousel visual system with bold typography, color hierarchy, and conversion-ready CTAs.',
    imageUrl: '/portfolio/graphic-3.svg',
    tags: ['Carousel Design', 'Visual System', 'Social Kit', 'Branding'],
    client: 'Veloce Digital',
    createdAt: '2026-10-26',
    featured: true,
  },
  {
    id: '12',
    title: 'High-CTR Performance Ad Creative Suite',
    category: 'graphic-design',
    description:
      'Scroll-stopping paid ad creatives engineered with clear value callouts, offer badges, and mobile-readable hierarchy.',
    imageUrl: '/portfolio/graphic-4.svg',
    tags: ['Meta Ads', 'Display Creative', 'Offer Banner', 'High CTR'],
    client: 'NovaFitness Club',
    createdAt: '2026-10-20',
    featured: false,
  },
];
