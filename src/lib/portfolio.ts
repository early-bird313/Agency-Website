import { PortfolioItem } from '@/types/portfolio';
import { AGENCY_INFO, INITIAL_PORTFOLIO_ITEMS } from './constants';
import { supabase, isSupabaseConfigured } from './supabase';

export const LOCAL_STORAGE_KEY = 'smartrise_portfolio_items';
export const PORTFOLIO_UPDATED_EVENT = 'smartrise-portfolio-updated';

export interface SupabasePortfolioRow {
  id: string;
  title: string;
  category: PortfolioItem['category'];
  description: string | null;
  image_url: string;
  full_screenshot_url?: string | null;
  video_url: string | null;
  live_demo_url: string | null;
  tags: string[] | null;
  client: string | null;
  created_at: string | null;
  featured: boolean | null;
}

export function mapRowToPortfolioItem(row: SupabasePortfolioRow): PortfolioItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description ?? '',
    imageUrl: row.image_url,
    fullScreenshotUrl: row.full_screenshot_url || undefined,
    videoUrl: row.video_url || undefined,
    liveDemoUrl: row.live_demo_url || undefined,
    tags: row.tags ?? [],
    client: row.client || undefined,
    createdAt: row.created_at || undefined,
    featured: Boolean(row.featured),
  };
}

/**
 * Builds a properly encoded WhatsApp chat URL targeting SmartRise Studio.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = (AGENCY_INFO.whatsappNumber || '01304630918').replace(/^0+/, '');
  return `https://wa.me/88${cleanPhone}?text=${encodeURIComponent(
    `Hello SmartRise Studio! ${message}`
  )}`;
}

/**
 * Normalizes a website or media URL so missing protocol values default to https://.
 */
export function normalizeExternalUrl(url?: string): string {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|\/|data:)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Extracts a YouTube video ID from watch, Shorts, embed, or youtu.be URLs.
 */
export function extractYouTubeId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i
  );
  return match ? match[1] : null;
}

/**
 * Returns the standard high-resolution YouTube thumbnail URL for a YouTube link.
 */
export function getYouTubeThumbnailUrl(url?: string): string | null {
  const id = extractYouTubeId(url);
  return id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : null;
}

/**
 * Extracts a Google Drive file ID from common Drive share, view, open, or preview URLs.
 */
export function extractGoogleDriveFileId(url?: string): string | null {
  if (!url) return null;
  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
  if (fileMatch) return fileMatch[1];

  const queryMatch = url.match(
    /drive\.google\.com\/(?:open|uc|thumbnail)\?[^#]*\bid=([A-Za-z0-9_-]+)/i
  );
  return queryMatch ? queryMatch[1] : null;
}

export type PortfolioDataSource = 'supabase' | 'local' | 'default';

export const REMOVED_DEMO_IMAGE_PATHS = new Set([
  '/portfolio/web-1.svg',
  '/portfolio/web-2.svg',
  '/portfolio/web-3.svg',
  '/portfolio/web-4.svg',
  '/portfolio/video-1.svg',
  '/portfolio/video-2.svg',
  '/portfolio/video-3.svg',
  '/portfolio/video-4.svg',
]);

/**
 * Checks whether an ID is a valid PostgreSQL UUID string.
 */
export function isUuid(id: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

/**
 * Removes legacy placeholder demo SVGs from stale DB/localStorage snapshots and
 * keeps current real default items when a replaced category has no real entries yet.
 */
function reconcileLegacyDemos(items: PortfolioItem[]): {
  items: PortfolioItem[];
  hasLegacyDemos: boolean;
} {
  const hasLegacyDemos = items.some((item) => REMOVED_DEMO_IMAGE_PATHS.has(item.imageUrl));
  if (!hasLegacyDemos) {
    return { items, hasLegacyDemos: false };
  }

  const cleaned = items.filter((item) => !REMOVED_DEMO_IMAGE_PATHS.has(item.imageUrl));
  const categoriesToSeed: Array<PortfolioItem['category']> = [
    'web-development',
    'video-editing',
  ];

  const additions: PortfolioItem[] = [];
  for (const cat of categoriesToSeed) {
    const hasRealInCategory = cleaned.some((item) => item.category === cat);
    if (!hasRealInCategory) {
      additions.push(...INITIAL_PORTFOLIO_ITEMS.filter((item) => item.category === cat));
    }
  }

  return {
    items: [...additions, ...cleaned],
    hasLegacyDemos: true,
  };
}

/**
 * Loads portfolio items along with the active data source metadata.
 */
export async function loadPortfolioProjectsWithMeta(): Promise<{
  items: PortfolioItem[];
  source: PortfolioDataSource;
  supabaseEmpty: boolean;
  hasLegacyDemos: boolean;
  supabaseError?: string;
}> {
  let supabaseEmpty = false;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('portfolio_projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        if (data.length > 0) {
          const mapped = (data as SupabasePortfolioRow[]).map(mapRowToPortfolioItem);
          const reconciled = reconcileLegacyDemos(mapped);
          return {
            items: reconciled.items,
            source: 'supabase',
            supabaseEmpty: false,
            hasLegacyDemos: reconciled.hasLegacyDemos,
          };
        }
        supabaseEmpty = true;
        return {
          items: INITIAL_PORTFOLIO_ITEMS,
          source: 'default',
          supabaseEmpty: true,
          hasLegacyDemos: false,
        };
      }

      if (error) {
        console.warn('Supabase fetch error, using built-in defaults', error);
        return {
          items: INITIAL_PORTFOLIO_ITEMS,
          source: 'default',
          supabaseEmpty: false,
          hasLegacyDemos: false,
          supabaseError: `${error.message}${error.code ? ` [${error.code}]` : ''}`,
        };
      }
    } catch (err) {
      console.warn('Supabase fetch failed, using built-in defaults', err);
      return {
        items: INITIAL_PORTFOLIO_ITEMS,
        source: 'default',
        supabaseEmpty: false,
        hasLegacyDemos: false,
        supabaseError: err instanceof Error ? err.message : 'Supabase connection error',
      };
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const local = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (local !== null) {
        const parsed: unknown = JSON.parse(local);
        if (Array.isArray(parsed)) {
          const reconciled = reconcileLegacyDemos(parsed as PortfolioItem[]);
          if (reconciled.hasLegacyDemos) {
            try {
              window.localStorage.setItem(
                LOCAL_STORAGE_KEY,
                JSON.stringify(reconciled.items)
              );
            } catch {
              // ignore quota errors during cleanup
            }
          }
          return {
            items: reconciled.items,
            source: 'local',
            supabaseEmpty,
            hasLegacyDemos: false,
          };
        }
      }
    } catch {
      // ignore invalid JSON and fall back to default items
    }
  }

  return {
    items: INITIAL_PORTFOLIO_ITEMS,
    source: 'default',
    supabaseEmpty,
    hasLegacyDemos: false,
  };
}

/**
 * Loads portfolio items from Supabase (if configured), localStorage fallback,
 * or default INITIAL_PORTFOLIO_ITEMS.
 */
export async function loadPortfolioProjects(): Promise<PortfolioItem[]> {
  const result = await loadPortfolioProjectsWithMeta();
  return result.items;
}

/**
 * Persists portfolio items to localStorage and notifies listening views.
 */
export function saveLocalPortfolioProjects(items: PortfolioItem[]): {
  ok: boolean;
  error?: string;
} {
  if (typeof window === 'undefined') {
    return { ok: false, error: 'Window is unavailable.' };
  }
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error && err.name === 'QuotaExceededError'
        ? 'Browser storage limit reached. Try using an image URL or smaller compressed images.'
        : 'Failed to save portfolio changes locally.';
    return { ok: false, error: message };
  }
}

/**
 * Clears local overrides and restores the built-in default portfolio items.
 */
export function resetLocalPortfolioProjects(): PortfolioItem[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(LOCAL_STORAGE_KEY);
    window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
  }
  return INITIAL_PORTFOLIO_ITEMS;
}

/**
 * Finds a single portfolio item by ID across Supabase, localStorage, and constants.
 */
export async function findPortfolioProjectById(id: string): Promise<PortfolioItem | null> {
  const decodedId = decodeURIComponent(id);
  const allProjects = await loadPortfolioProjects();
  return allProjects.find((item) => item.id === decodedId) ?? null;
}

/**
 * Extracts a clean display domain/host from a live demo URL.
 */
export function formatDisplayUrl(url?: string): string {
  if (!url) return 'smartrisestudio.com/preview';
  try {
    const parsed = new URL(url);
    return `${parsed.host}${parsed.pathname === '/' ? '' : parsed.pathname}`;
  } catch {
    return url.replace(/^https?:\/\//, '');
  }
}
