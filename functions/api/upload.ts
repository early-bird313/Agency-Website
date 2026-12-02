import { verifyAdminSession } from '../lib/auth';
import { jsonResponse, PagesContext } from '../lib/types';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  if (!(await verifyAdminSession(request, env))) {
    return jsonResponse({ error: 'Unauthorized. Please sign in again.' }, 401);
  }

  if (!env.MEDIA_BUCKET) {
    return jsonResponse(
      {
        r2Configured: false,
        error: 'Cloudflare R2 binding "MEDIA_BUCKET" is not configured.',
      },
      501
    );
  }

  try {
    const formData = await request.formData();
    const fileEntry = formData.get('file');
    if (!fileEntry || typeof fileEntry === 'string') {
      return jsonResponse({ error: 'No image file provided.' }, 400);
    }

    const file = fileEntry as File;
    if (file.size > MAX_UPLOAD_BYTES) {
      return jsonResponse({ error: 'File exceeds 10 MB upload limit.' }, 400);
    }

    const rawExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const safeExt = rawExt.replace(/[^a-z0-9]/g, '') || 'jpg';
    const key = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${safeExt}`;

    const bytes = await file.arrayBuffer();
    await env.MEDIA_BUCKET.put(key, bytes, {
      httpMetadata: {
        contentType: file.type || 'application/octet-stream',
        cacheControl: 'public, max-age=31536000, immutable',
      },
    });

    return jsonResponse(
      {
        ok: true,
        url: `/api/media/${encodeURIComponent(key)}`,
      },
      201
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to upload image to R2.';
    return jsonResponse({ error: message }, 500);
  }
}
