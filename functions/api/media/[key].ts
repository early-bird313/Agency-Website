import { PagesContext } from '../../lib/types';

export async function onRequestGet(
  context: PagesContext<{ key?: string }>
): Promise<Response> {
  const { env, params } = context;
  if (!env.MEDIA_BUCKET) {
    return new Response('R2 storage is not configured.', { status: 404 });
  }

  const rawKey = params.key || '';
  const key = decodeURIComponent(rawKey).replace(/[^a-zA-Z0-9._-]/g, '');
  if (!key) {
    return new Response('Invalid media key.', { status: 400 });
  }

  const object = await env.MEDIA_BUCKET.get(key);
  if (!object || !object.body) {
    return new Response('Media not found.', { status: 404 });
  }

  const headers = new Headers();
  headers.set(
    'Content-Type',
    object.httpMetadata?.contentType || 'application/octet-stream'
  );
  headers.set(
    'Cache-Control',
    object.httpMetadata?.cacheControl || 'public, max-age=31536000, immutable'
  );
  if (object.httpEtag) {
    headers.set('ETag', object.httpEtag);
  }

  return new Response(object.body, { status: 200, headers });
}
