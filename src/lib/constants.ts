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
    id: '3',
    title: 'Dynamic Brand Commercial & Reel Edit',
    category: 'video-editing',
    description:
      'Fast-paced, high-retention video edit featuring sound design, motion graphics, and color grading tailored for viral reach.',
    imageUrl: '/portfolio/video-1.svg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    tags: ['Commercial', 'Reels / Shorts', 'Sound Design', 'Motion Graphics'],
    client: 'Fitness & Apparel Co.',
    createdAt: '2026-11-05',
    featured: true,
  },
  {
    id: '5',
    title: 'YouTube Long-form Content & Storytelling Edit',
    category: 'video-editing',
    description:
      'Engaging pacing with B-roll integration, dynamic captions, and narrative sound design to maximize watch time.',
    imageUrl: '/portfolio/video-2.svg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    tags: ['YouTube Editing', 'Storytelling', 'Pacing', 'Color Grade'],
    client: 'Tech Creator',
    createdAt: '2026-10-28',
    featured: false,
  },
  {
    id: '9',
    title: 'High-Retention Product Launch Ad (9:16 Reel)',
    category: 'video-editing',
    description:
      '3-second visual hook, rhythmic transitions, product macro shots, and kinetic subtitles crafted specifically for Meta & TikTok paid ads.',
    imageUrl: '/portfolio/video-3.svg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    tags: ['Paid Ad Video', '3-Sec Hook', 'TikTok / Reels', 'Kinetic Type'],
    client: 'GlowSkin Cosmetics',
    createdAt: '2026-10-24',
    featured: true,
  },
  {
    id: '10',
    title: 'Podcast Highlights & Multi-Cam Motion Reels',
    category: 'video-editing',
    description:
      'Punchy short-form podcast clips with animated speaker framing, dynamic word-by-word captions, and crisp voice mastering.',
    imageUrl: '/portfolio/video-4.svg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    tags: ['Podcast Clips', 'Captions', 'Audio Mastering', 'Shorts'],
    client: 'FounderTalks Media',
    createdAt: '2026-10-19',
    featured: false,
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
