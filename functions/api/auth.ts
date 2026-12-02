import {
  clearSessionCookie,
  createSessionCookie,
  getAdminConfig,
  timingSafeEqualStrings,
  verifyAdminSession,
} from '../lib/auth';
import { jsonResponse, PagesContext } from '../lib/types';

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const authenticated = await verifyAdminSession(request, env);
  const config = getAdminConfig(env);

  return jsonResponse({
    authenticated,
    d1Configured: Boolean(env.DB),
    r2Configured: Boolean(env.MEDIA_BUCKET),
    passwordConfigured: config.configuredPassword,
    emailRequired: Boolean(config.expectedEmail),
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  let body: { email?: string; password?: string };
  try {
    body = (await request.json()) as { email?: string; password?: string };
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const config = getAdminConfig(env);
  const suppliedPassword = typeof body.password === 'string' ? body.password.trim() : '';
  const suppliedEmail =
    typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

  if (config.expectedEmail) {
    if (!timingSafeEqualStrings(suppliedEmail, config.expectedEmail)) {
      return jsonResponse({ error: 'Invalid admin email or password.' }, 401);
    }
  }

  if (!suppliedPassword || !timingSafeEqualStrings(suppliedPassword, config.expectedPassword)) {
    return jsonResponse(
      {
        error: config.configuredPassword
          ? 'Incorrect admin password.'
          : 'Incorrect password. (Default passcode is smartrise2026 until ADMIN_PASSWORD is set.)',
      },
      401
    );
  }

  const cookie = await createSessionCookie(request, env);
  return jsonResponse(
    {
      ok: true,
      authenticated: true,
      d1Configured: Boolean(env.DB),
      r2Configured: Boolean(env.MEDIA_BUCKET),
      passwordConfigured: config.configuredPassword,
      emailRequired: Boolean(config.expectedEmail),
    },
    200,
    { 'Set-Cookie': cookie }
  );
}

export async function onRequestDelete(context: PagesContext): Promise<Response> {
  const { request } = context;
  const cookie = clearSessionCookie(request);
  return jsonResponse({ ok: true, authenticated: false }, 200, {
    'Set-Cookie': cookie,
  });
}
