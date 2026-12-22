// Local preview on 127.0.0.1 with the same headers as site/_headers.
import { readFileSync } from 'node:fs';
import http from 'node:http';

const files = { '/': ['index.html', 'text/html'], '/index.html': ['index.html', 'text/html'], '/guard.js': ['guard.js', 'text/javascript'], '/app.js': ['app.js', 'text/javascript'], '/i18n.js': ['i18n.js', 'text/javascript'], '/style.css': ['style.css', 'text/css'], '/icon.svg': ['icon.svg', 'image/svg+xml'] };
export const headers = () => Object.fromEntries(readFileSync(new URL('site/_headers', import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('  ')).map((l) => [l.slice(2, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));

export const server = () => http.createServer((req, res) => {
  const entry = Object.hasOwn(files, req.url.split('?')[0]) ? files[req.url.split('?')[0]] : null;
  if (!entry) return res.writeHead(404).end();
  res.writeHead(200, { ...headers(), 'content-type': `${entry[1]}; charset=utf-8` }).end(readFileSync(new URL(`site/${entry[0]}`, import.meta.url)));
});

if (process.argv[1]?.endsWith('serve.mjs')) server().listen(8080, '127.0.0.1', () => console.log('http://127.0.0.1:8080'));
