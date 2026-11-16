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
    id: '3',
    title: 'Dynamic Brand Commercial & Reel Edit',
    category: 'video-editing',
    description:
      'Fast-paced, high-retention video edit featuring sound design, motion graphics, and color grading tailored for viral reach.',
    imageUrl: '/portfolio/video-1.svg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Demo YouTube video
    tags: ['Commercial', 'Reels / Shorts', 'Sound Design', 'Motion Graphics'],
    client: 'Fitness & Apparel Co.',
    createdAt: '2026-11-05',
    featured: true,
  },
  {
    id: '4',
    title: 'Modern Business Landing Page & Web Platform',
    category: 'web-development',
    description:
      'A sleek, responsive, and SEO-optimized website built with Next.js, Tailwind CSS, and lightning-fast page loading speeds.',
    imageUrl: '/portfolio/web-1.svg',
    liveDemoUrl: 'https://example.com',
    tags: ['Next.js', 'Tailwind CSS', 'Responsive UI', 'SEO Optimized'],
    client: 'FinTech Startup',
    createdAt: '2026-11-01',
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
    id: '6',
    title: 'Conversion-Focused E-Commerce Storefront',
    category: 'web-development',
    description:
      'Minimalist product catalog, frictionless checkout flow, and mobile-first design built for high sales conversion.',
    imageUrl: '/portfolio/web-2.svg',
    liveDemoUrl: 'https://example.com',
    tags: ['E-Commerce', 'Full Stack', 'Payment Integration', 'Fast Load'],
    client: 'Fashion Boutique',
    createdAt: '2026-10-22',
    featured: false,
  },
];
