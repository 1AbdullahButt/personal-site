// Renders public/og.png (1200x630) in the site's live-captions style. Run: npm run og -- <prs> <projects>
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const prs = Number(process.argv[2] || 80);
const projects = process.argv[3] || '51';
const font = 'Arial, Helvetica, sans-serif';
const mono = 'Consolas, Menlo, monospace';
const ink = '#141413', soft = '#55534e', mute = '#6c6963', ghost = '#a3a099', red = '#e5402a', paper = '#f3f1ec', line = '#dad6ce';

const photo = await sharp(fileURLToPath(new URL('../src/assets/me.webp', import.meta.url)))
  .grayscale().resize(160, 160).jpeg({ quality: 85 }).toBuffer();
const href = `data:image/jpeg;base64,${photo.toString('base64')}`;

// Waveform: one bar per merged fix, same seeded shape as the site.
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const x0 = 72, x1 = 1128, mid = 468, maxH = 96;
const step = (x1 - x0) / prs, w = Math.max(3, step * 0.55);
const bars = Array.from({ length: prs }, (_, i) => {
  const env = 0.35 + 0.65 * Math.sin(Math.PI * ((i + 0.5) / prs));
  const h = Math.max(8, (0.25 + rnd() * 0.75) * env * maxH);
  const x = x0 + i * step;
  return `<rect x="${x.toFixed(1)}" y="${(mid - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(w / 2).toFixed(1)}" fill="${i === prs - 1 ? red : ink}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><clipPath id="c"><circle cx="112" cy="140" r="40"/></clipPath></defs>
  <rect width="1200" height="630" fill="${paper}"/>
  <circle cx="80" cy="62" r="6" fill="${red}"/>
  <text x="96" y="68" font-family="${mono}" font-size="17" fill="${ink}" letter-spacing="1">REC  00:00:01</text>
  <text x="1128" y="68" text-anchor="end" font-family="${font}" font-weight="700" font-size="20" fill="${ink}">Abdullah Butt</text>
  <line x1="72" y1="96" x2="1128" y2="96" stroke="${line}"/>
  <image x="72" y="100" width="80" height="80" xlink:href="${href}" clip-path="url(#c)"/>
  <circle cx="112" cy="140" r="46" fill="none" stroke="${red}" stroke-width="2.5"/>
  <text x="182" y="132" font-family="${mono}" font-size="15" fill="${mute}" letter-spacing="1.5">ABDULLAH · AI PRODUCT ENGINEER</text>
  <text x="182" y="158" font-family="${font}" font-size="17" fill="${soft}">Open to remote roles</text>
  <text x="72" y="282" font-family="${font}" font-weight="700" font-size="76" letter-spacing="-3" fill="${ink}">Hi, I'm Abdullah<tspan fill="${red}">.</tspan></text>
  <text x="72" y="358" font-family="${font}" font-weight="700" font-size="48" letter-spacing="-1.5" fill="${ink}">I build AI products that listen<tspan fill="${ghost}">, and fix the tools</tspan></text>
  ${bars}
  <text x="72" y="584" font-family="${font}" font-weight="700" font-size="40" letter-spacing="-1.5" fill="${ink}">${prs}</text>
  <text x="${72 + String(prs).length * 24 + 14}" y="582" font-family="${font}" font-size="18" fill="${soft}">fixes merged upstream</text>
  <text x="420" y="584" font-family="${font}" font-weight="700" font-size="40" letter-spacing="-1.5" fill="${ink}">${projects}</text>
  <text x="${420 + String(projects).length * 24 + 14}" y="582" font-family="${font}" font-size="18" fill="${soft}">open-source projects</text>
  <text x="1128" y="582" text-anchor="end" font-family="${mono}" font-size="15" fill="${mute}">Google · NVIDIA · Microsoft</text>
</svg>`;

const png = new Resvg(svg, { font: { loadSystemFonts: true, defaultFontFamily: 'Arial' } }).render().asPng();
writeFileSync(new URL('../public/og.png', import.meta.url), png);
console.log(`wrote public/og.png (${png.length} bytes)`);
