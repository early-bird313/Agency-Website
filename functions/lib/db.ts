import { D1Database } from './types';

export type PortfolioCategoryValue =
  | 'graphic-design'
  | 'video-editing'
  | 'web-development';

export interface D1PortfolioRow {
  id: string;
  title: string;
  category: PortfolioCategoryValue;
  description: string;
  image_url: string;
  full_screenshot_url: string;
  video_url: string;
  live_demo_url: string;
  tags: string;
  client: string;
  featured: number;
  created_at: string;
}

export interface ApiPortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategoryValue;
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

const VALID_CATEGORIES = new Set<PortfolioCategoryValue>([
  'graphic-design',
  'video-editing',
  'web-development',
]);

export const LEGACY_DEMO_IMAGE_PATHS = [
  '/portfolio/web-1.svg',
  '/portfolio/web-2.svg',
  '/portfolio/web-3.svg',
  '/portfolio/web-4.svg',
  '/portfolio/video-1.svg',
  '/portfolio/video-2.svg',
  '/portfolio/video-3.svg',
  '/portfolio/video-4.svg',
];

let schemaReady = false;

export async function ensurePortfolioTable(db: D1Database): Promise<void> {
  if (schemaReady) return;

  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS portfolio_projects (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        category TEXT NOT NULL CHECK (category IN ('graphic-design', 'video-editing', 'web-development')),
        description TEXT NOT NULL DEFAULT '',
        image_url TEXT NOT NULL,
        full_screenshot_url TEXT NOT NULL DEFAULT '',
        video_url TEXT NOT NULL DEFAULT '',
        live_demo_url TEXT NOT NULL DEFAULT '',
        tags TEXT NOT NULL DEFAULT '[]',
        client TEXT NOT NULL DEFAULT '',
        featured INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`
    )
    .run();

  await db
    .prepare(
      `CREATE INDEX IF NOT EXISTS idx_portfolio_created_at ON portfolio_projects (created_at DESC)`
    )
    .run();

  schemaReady = true;
}

export function isValidCategory(value: unknown): value is PortfolioCategoryValue {
  return typeof value === 'string' && VALID_CATEGORIES.has(value as PortfolioCategoryValue);
}

export function isUuid(id: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

export function mapD1RowToPortfolioItem(row: D1PortfolioRow): ApiPortfolioItem {
  let parsedTags: string[] = [];
  try {
    const raw: unknown = JSON.parse(row.tags || '[]');
    if (Array.isArray(raw)) {
      parsedTags = raw.filter((item): item is string => typeof item === 'string');
    }
  } catch {
    parsedTags = [];
  }

  return {
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description || '',
    imageUrl: row.image_url,
    fullScreenshotUrl: row.full_screenshot_url || undefined,
    videoUrl: row.video_url || undefined,
    liveDemoUrl: row.live_demo_url || undefined,
    tags: parsedTags,
    client: row.client || undefined,
    createdAt: row.created_at || undefined,
    featured: Boolean(row.featured),
  };
}
