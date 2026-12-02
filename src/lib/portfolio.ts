import { PortfolioItem } from '@/types/portfolio';
import { AGENCY_INFO, INITIAL_PORTFOLIO_ITEMS } from './constants';

export const LOCAL_STORAGE_KEY = 'smartrise_portfolio_items';
export const PORTFOLIO_UPDATED_EVENT = 'smartrise-portfolio-updated';

export type PortfolioDataSource = 'd1' | 'local' | 'default';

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

/**
 * Checks whether an ID is a valid UUID string.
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
 * Loads portfolio items from Cloudflare D1 (/api/projects), localStorage fallback,
 * or default INITIAL_PORTFOLIO_ITEMS along with source metadata.
 */
export async function loadPortfolioProjectsWithMeta(): Promise<{
  items: PortfolioItem[];
  source: PortfolioDataSource;
  dbEmpty: boolean;
  hasLegacyDemos: boolean;
  apiAvailable: boolean;
  dbError?: string;
}> {
  if (typeof window !== 'undefined') {
    try {
      const response = await fetch('/api/projects', { cache: 'no-store' });

      if (response.ok) {
        const data = (await response.json()) as { items?: PortfolioItem[] };
        const items = Array.isArray(data.items) ? data.items : [];
        if (items.length > 0) {
          const reconciled = reconcileLegacyDemos(items);
          return {
            items: reconciled.items,
            source: 'd1',
            dbEmpty: false,
            hasLegacyDemos: reconciled.hasLegacyDemos,
            apiAvailable: true,
          };
        }
        return {
          items: INITIAL_PORTFOLIO_ITEMS,
          source: 'default',
          dbEmpty: true,
          hasLegacyDemos: false,
          apiAvailable: true,
        };
      }

      if (response.status === 503 || response.status === 500) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        return {
          items: INITIAL_PORTFOLIO_ITEMS,
          source: 'default',
          dbEmpty: false,
          hasLegacyDemos: false,
          apiAvailable: true,
          dbError: data.error || 'Cloudflare D1 database is not bound yet.',
        };
      }
    } catch {
      // /api/projects unavailable (e.g. local next dev without Wrangler) -> fall back to localStorage
    }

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
            dbEmpty: false,
            hasLegacyDemos: false,
            apiAvailable: false,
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
    dbEmpty: false,
    hasLegacyDemos: false,
    apiAvailable: false,
  };
}

/**
 * Loads portfolio items from Cloudflare D1 (if available), localStorage fallback,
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
 * Finds a single portfolio item by ID across Cloudflare D1, localStorage, and constants.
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
