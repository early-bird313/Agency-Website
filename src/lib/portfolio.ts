import { PortfolioItem } from '@/types/portfolio';
import { AGENCY_INFO, INITIAL_PORTFOLIO_ITEMS } from './constants';
import { supabase, isSupabaseConfigured } from './supabase';

const LOCAL_STORAGE_KEY = 'smartrise_portfolio_items';

interface SupabasePortfolioRow {
  id: string;
  title: string;
  category: PortfolioItem['category'];
  description: string | null;
  image_url: string;
  video_url: string | null;
  live_demo_url: string | null;
  tags: string[] | null;
  client: string | null;
  created_at: string | null;
  featured: boolean | null;
}

function mapRowToPortfolioItem(row: SupabasePortfolioRow): PortfolioItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description ?? '',
    imageUrl: row.image_url,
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
 * Loads portfolio items from Supabase (if configured), localStorage fallback,
 * or default INITIAL_PORTFOLIO_ITEMS.
 */
export async function loadPortfolioProjects(): Promise<PortfolioItem[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('portfolio_projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        return (data as SupabasePortfolioRow[]).map(mapRowToPortfolioItem);
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local storage', err);
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const local = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (local) {
        const parsed: unknown = JSON.parse(local);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as PortfolioItem[];
        }
      }
    } catch {
      // ignore invalid JSON and fall back to default items
    }
  }

  return INITIAL_PORTFOLIO_ITEMS;
}

/**
 * Finds a single portfolio item by ID across Supabase, localStorage, and constants.
 */
export async function findPortfolioProjectById(id: string): Promise<PortfolioItem | null> {
  const decodedId = decodeURIComponent(id);
  const allProjects = await loadPortfolioProjects();
  const match = allProjects.find((item) => item.id === decodedId);
  if (match) return match;

  return INITIAL_PORTFOLIO_ITEMS.find((item) => item.id === decodedId) ?? null;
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
