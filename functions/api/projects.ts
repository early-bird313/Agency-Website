import { verifyAdminSession } from '../lib/auth';
import {
  ApiPortfolioItem,
  D1PortfolioRow,
  ensurePortfolioTable,
  isUuid,
  isValidCategory,
  LEGACY_DEMO_IMAGE_PATHS,
  mapD1RowToPortfolioItem,
} from '../lib/db';
import { jsonResponse, PagesContext } from '../lib/types';

interface ProjectInput {
  id?: unknown;
  title?: unknown;
  category?: unknown;
  description?: unknown;
  imageUrl?: unknown;
  fullScreenshotUrl?: unknown;
  videoUrl?: unknown;
  liveDemoUrl?: unknown;
  tags?: unknown;
  client?: unknown;
  featured?: unknown;
  createdAt?: unknown;
}

function normalizeProjectInput(raw: ProjectInput, assignNewUuid: boolean): ApiPortfolioItem | null {
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  const imageUrl = typeof raw.imageUrl === 'string' ? raw.imageUrl.trim() : '';

  if (!title || !imageUrl || !isValidCategory(raw.category)) {
    return null;
  }

  const rawId = typeof raw.id === 'string' ? raw.id.trim() : '';
  const id = assignNewUuid || !isUuid(rawId) ? crypto.randomUUID() : rawId;

  const tags = Array.isArray(raw.tags)
    ? raw.tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0).map((t) => t.trim())
    : [];

  const createdAt =
    typeof raw.createdAt === 'string' && raw.createdAt.trim()
      ? raw.createdAt.trim()
      : new Date().toISOString();

  return {
    id,
    title,
    category: raw.category,
    description: typeof raw.description === 'string' ? raw.description.trim() : '',
    imageUrl,
    fullScreenshotUrl:
      typeof raw.fullScreenshotUrl === 'string' && raw.fullScreenshotUrl.trim()
        ? raw.fullScreenshotUrl.trim()
        : undefined,
    videoUrl:
      typeof raw.videoUrl === 'string' && raw.videoUrl.trim()
        ? raw.videoUrl.trim()
        : undefined,
    liveDemoUrl:
      typeof raw.liveDemoUrl === 'string' && raw.liveDemoUrl.trim()
        ? raw.liveDemoUrl.trim()
        : undefined,
    tags,
    client:
      typeof raw.client === 'string' && raw.client.trim() ? raw.client.trim() : undefined,
    createdAt,
    featured: Boolean(raw.featured),
  };
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { env } = context;
  if (!env.DB) {
    return jsonResponse(
      { error: 'Cloudflare D1 binding "DB" is not configured in Pages Settings.' },
      503
    );
  }

  try {
    await ensurePortfolioTable(env.DB);
    const result = await env.DB.prepare(
      `SELECT id, title, category, description, image_url, full_screenshot_url, video_url, live_demo_url, tags, client, featured, created_at
       FROM portfolio_projects
       ORDER BY created_at DESC, rowid DESC`
    ).all<D1PortfolioRow>();

    const items = (result.results || []).map(mapD1RowToPortfolioItem);
    return jsonResponse({ items });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to load projects from D1.';
    return jsonResponse({ error: message }, 500);
  }
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  if (!env.DB) {
    return jsonResponse(
      { error: 'Cloudflare D1 binding "DB" is not configured in Pages Settings.' },
      503
    );
  }

  if (!(await verifyAdminSession(request, env))) {
    return jsonResponse({ error: 'Unauthorized. Please sign in again.' }, 401);
  }

  let body: { project?: ProjectInput; items?: ProjectInput[] };
  try {
    body = (await request.json()) as { project?: ProjectInput; items?: ProjectInput[] };
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const rawList = Array.isArray(body.items)
    ? body.items
    : body.project
      ? [body.project]
      : [];

  if (rawList.length === 0) {
    return jsonResponse({ error: 'No project payload provided.' }, 400);
  }

  const normalizedItems: ApiPortfolioItem[] = [];
  for (const raw of rawList) {
    const item = normalizeProjectInput(raw, true);
    if (!item) {
      return jsonResponse(
        { error: 'Each project requires a valid title, category, and thumbnail image.' },
        400
      );
    }
    normalizedItems.push(item);
  }

  try {
    await ensurePortfolioTable(env.DB);
    const insertSql = `INSERT INTO portfolio_projects
      (id, title, category, description, image_url, full_screenshot_url, video_url, live_demo_url, tags, client, featured, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const statements = normalizedItems.map((item) =>
      env.DB!.prepare(insertSql).bind(
        item.id,
        item.title,
        item.category,
        item.description,
        item.imageUrl,
        item.fullScreenshotUrl || '',
        item.videoUrl || '',
        item.liveDemoUrl || '',
        JSON.stringify(item.tags),
        item.client || '',
        item.featured ? 1 : 0,
        item.createdAt || new Date().toISOString()
      )
    );

    if (statements.length === 1) {
      await statements[0].run();
    } else {
      await env.DB.batch(statements);
    }

    return jsonResponse({ ok: true, items: normalizedItems }, 201);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to save project in D1.';
    return jsonResponse({ error: message }, 500);
  }
}

export async function onRequestPut(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  if (!env.DB) {
    return jsonResponse(
      { error: 'Cloudflare D1 binding "DB" is not configured in Pages Settings.' },
      503
    );
  }

  if (!(await verifyAdminSession(request, env))) {
    return jsonResponse({ error: 'Unauthorized. Please sign in again.' }, 401);
  }

  let body: { project?: ProjectInput } & ProjectInput;
  try {
    body = (await request.json()) as { project?: ProjectInput } & ProjectInput;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const raw = body.project || body;
  const item = normalizeProjectInput(raw, false);
  if (!item || typeof raw.id !== 'string' || !raw.id.trim()) {
    return jsonResponse(
      { error: 'Valid project id, title, category, and thumbnail image are required.' },
      400
    );
  }

  try {
    await ensurePortfolioTable(env.DB);
    const result = await env.DB.prepare(
      `UPDATE portfolio_projects
       SET title = ?, category = ?, description = ?, image_url = ?, full_screenshot_url = ?, video_url = ?, live_demo_url = ?, tags = ?, client = ?, featured = ?
       WHERE id = ?`
    )
      .bind(
        item.title,
        item.category,
        item.description,
        item.imageUrl,
        item.fullScreenshotUrl || '',
        item.videoUrl || '',
        item.liveDemoUrl || '',
        JSON.stringify(item.tags),
        item.client || '',
        item.featured ? 1 : 0,
        raw.id.trim()
      )
      .run();

    if ((result.meta?.changes ?? 0) === 0) {
      return jsonResponse({ error: 'Project not found in D1 database.' }, 404);
    }

    return jsonResponse({ ok: true, item: { ...item, id: raw.id.trim() } });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update project in D1.';
    return jsonResponse({ error: message }, 500);
  }
}

export async function onRequestDelete(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  if (!env.DB) {
    return jsonResponse(
      { error: 'Cloudflare D1 binding "DB" is not configured in Pages Settings.' },
      503
    );
  }

  if (!(await verifyAdminSession(request, env))) {
    return jsonResponse({ error: 'Unauthorized. Please sign in again.' }, 401);
  }

  const url = new URL(request.url);
  const action = url.searchParams.get('action');

  try {
    await ensurePortfolioTable(env.DB);

    if (action === 'clean-legacy') {
      const placeholders = LEGACY_DEMO_IMAGE_PATHS.map(() => '?').join(', ');
      await env.DB.prepare(
        `DELETE FROM portfolio_projects WHERE image_url IN (${placeholders})`
      )
        .bind(...LEGACY_DEMO_IMAGE_PATHS)
        .run();
      return jsonResponse({ ok: true });
    }

    const id = url.searchParams.get('id')?.trim();
    if (!id) {
      return jsonResponse({ error: 'Project id is required.' }, 400);
    }

    const result = await env.DB.prepare(
      `DELETE FROM portfolio_projects WHERE id = ?`
    )
      .bind(id)
      .run();

    if ((result.meta?.changes ?? 0) === 0) {
      return jsonResponse({ error: 'Project not found in D1 database.' }, 404);
    }

    return jsonResponse({ ok: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete project from D1.';
    return jsonResponse({ error: message }, 500);
  }
}
