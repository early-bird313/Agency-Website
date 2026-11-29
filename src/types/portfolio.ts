export type PortfolioCategory = 'all' | 'graphic-design' | 'video-editing' | 'web-development';

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'graphic-design' | 'video-editing' | 'web-development';
  description: string;
  imageUrl: string;
  fullScreenshotUrl?: string;
  videoUrl?: string;
  liveDemoUrl?: string;
  tags: string[];
  client?: string;
  createdAt?: string;
  featured?: boolean;
}
