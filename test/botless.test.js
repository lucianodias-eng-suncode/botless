import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { headers, server } from '../serve.mjs';
import { TEXT, footerYear, pick } from '../site/i18n.js';
import { gate } from '../worker/origin-gate.js';

let visits = 0;
async function visit(hostname) {
  let target = null;
  globalThis.location = { hostname, pathname: '/menu', search: '?a=1', replace: (u) => { target = u; } };
  try {
    await import(`../site/guard.js?visit=${visits++}`);
  } finally {
    delete globalThis.location;
  }
  return target;
}

test('the guard redirects copies only', async () => {
  for (const host of ['example-charm.pages.dev', 'localhost', '127.0.0.1', '']) assert.equal(await visit(host), null);
  for (const host of ['evil.example', 'example-charm.pages.dev.evil.example']) assert.equal(await visit(host), 'https://example-charm.pages.dev/menu?a=1');
  assert.ok(statSync(new URL('../site/guard.js', import.meta.url)).size < 450);
});

test('origin gate', async () => {
  const env = { ALLOWED_ORIGINS: 'https://example-charm.pages.dev' };
  const next = async () => new Response('ok', { headers: { 'access-control-allow-origin': '*' } });
  const call = (h, method = 'GET') => gate(new Request('https://api.example/x', { method, headers: h }), env, next);
  assert.equal((await call({ origin: 'https://evil.example' })).status, 403);
  assert.equal((await call({ referer: 'https://evil.example/page' })).status, 403);
  assert.equal((await call({ origin: 'null' })).status, 403);
  const ok = await call({ origin: env.ALLOWED_ORIGINS });
  assert.equal(ok.headers.get('access-control-allow-origin'), env.ALLOWED_ORIGINS);
  const direct = await call({});
  assert.equal(direct.status, 200);
  assert.equal(direct.headers.get('access-control-allow-origin'), null);
  assert.equal((await call({ origin: env.ALLOWED_ORIGINS }, 'OPTIONS')).status, 204);
});

test('headers are sent by the preview server and unknown paths are refused', async () => {
  assert.match(headers()['Content-Security-Policy'], /frame-ancestors 'none'/);
  const app = server();
  await new Promise((r) => app.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${app.address().port}`;
  try {
    assert.equal((await fetch(`${base}/`)).headers.get('x-frame-options'), 'DENY');
    for (const path of ['/constructor', '/_headers', '/../package.json']) assert.equal((await fetch(base + path)).status, 404);
  } finally {
    app.close();
  }
});

test('languages and footer year', () => {
  assert.equal(pick(['fr-CA']), 'fr');
  assert.equal(pick(['pt-BR']), 'en');
  const page = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
  for (const key of [...page.matchAll(/data-i18n="(\w+)"/g)].map((m) => m[1])) assert.ok(TEXT.fr[key], key);
  assert.equal(footerYear('2026', new Date(2027, 0, 1)), 2027);
  assert.equal(footerYear('2026', new Date(2000, 0, 1)), 2026);
});
