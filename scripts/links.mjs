// Runs after `astro build`: every link that leaves the site opens in a new tab, with
// rel="noopener noreferrer" and a hint for screen readers. Internal anchors and mailto stay as they are.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = new URL(process.env.SITE_URL || 'https://abdullahbutt.vercel.app').host;
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const pages = readdirSync(dist, { recursive: true }).filter((f) => String(f).endsWith('.html'));
const hint = '<span class="sr"> (opens in a new tab)</span>';

for (const page of pages) {
  const file = join(dist, String(page));
  let count = 0;
  // Attribute values are matched as whole quoted strings, so a ">" inside one (a PR title like
  // "Claude Code's <synthetic> notices") can't end the tag early.
  const tag = /<a((?:\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*>([\s\S]*?)<\/a>/g;
  const html = readFileSync(file, 'utf8').replace(tag, (whole, attrs, inner) => {
    const href = (attrs.match(/\shref="([^"]*)"/) || [])[1] || '';
    if (!/^https?:\/\//i.test(href) || new URL(href).host === site) return whole;
    let a = attrs.replace(/\starget="[^"]*"/, '');
    const rel = new Set(((a.match(/\srel="([^"]*)"/) || [])[1] || '').split(/\s+/).filter(Boolean));
    rel.add('noopener'); rel.add('noreferrer');
    a = a.replace(/\srel="[^"]*"/, '') + ` target="_blank" rel="${[...rel].join(' ')}"`;
    count++;
    // Bars in the waveform are hidden from screen readers and have no text, so they need no hint.
    return `<a${a}>${inner}${/aria-hidden|tabindex="-1"/.test(attrs) || !inner.trim() ? '' : hint}</a>`;
  });
  writeFileSync(file, html);
  console.log(`links: ${page} (${count} external)`);
}
