// Cloudflare Worker: only allowed origins may use the protected resource from a browser.
const list = (env) => String(env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);

function originOf(request) {
  const value = request.headers.get('origin') ?? request.headers.get('referer');
  if (value === null) return null;
  try { return new URL(value).origin; } catch { return 'invalid'; }
}

export async function gate(request, env, next) {
  const origin = originOf(request);
  if (origin !== null && !list(env).includes(origin)) {
    return new Response('Forbidden', { status: 403, headers: { vary: 'Origin, Referer', 'cache-control': 'no-store' } });
  }
  const cors = origin ? { 'access-control-allow-origin': origin } : {};
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { ...cors, 'access-control-allow-methods': 'GET, HEAD', vary: 'Origin, Referer' } });
  }
  const response = await next(request);
  const headers = new Headers(response.headers);
  headers.delete('access-control-allow-origin');
  for (const [k, v] of Object.entries(cors)) headers.set(k, v);
  headers.append('vary', 'Origin, Referer');
  return new Response(response.body, { status: response.status, headers });
}

export default { fetch: (request, env) => gate(request, env, fetch) };
