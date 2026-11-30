// Runs after `astro build`: adds a Content-Security-Policy meta tag to every page, allowing only
// this site's own files plus the exact inline scripts the page ships (by SHA-256 hash).
// Editing an inline script changes its hash, and this step recomputes it on every build.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const pages = readdirSync(dist, { recursive: true }).filter((f) => String(f).endsWith('.html'));

for (const page of pages) {
  const file = join(dist, String(page));
  let html = readFileSync(file, 'utf8');
  const hashes = [...html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)]
    .filter(([, attrs = '']) => !/\bsrc=/.test(attrs) && !/application\/ld\+json/.test(attrs))
    .map(([, , body]) => `'sha256-${createHash('sha256').update(body).digest('base64')}'`);
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
  html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
  html = html.replace(/<meta charset="utf-8"\s*\/?>/i, (m) => `${m}<meta http-equiv="Content-Security-Policy" content="${policy}">`);
  if (!html.includes('http-equiv="Content-Security-Policy"')) throw new Error(`csp: no <meta charset> in ${page}`);
  writeFileSync(file, html);
  console.log(`csp: ${page} (${hashes.length} inline script${hashes.length === 1 ? '' : 's'})`);
}
