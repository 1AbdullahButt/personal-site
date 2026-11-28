// Renders public/og.png (1200x630) from an SVG template. Run: npm run og
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';

const prs = process.argv[2] || '78';
const projects = process.argv[3] || '49';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0e1110"/><stop offset="1" stop-color="#102a24"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1080" cy="90" r="260" fill="#6fd3b4" opacity="0.06"/>
  <rect x="80" y="86" rx="20" width="420" height="40" fill="#15302a"/>
  <circle cx="104" cy="106" r="6" fill="#6fd3b4"/>
  <text x="120" y="113" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#6fd3b4">Open to remote AI Product Engineer roles</text>
  <text x="80" y="232" font-family="Segoe UI, Arial, sans-serif" font-size="76" font-weight="700" fill="#ecebe6" letter-spacing="-2">Muhammad Abdullah Butt</text>
  <text x="80" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="40" fill="#9ba39f">AI Product Engineer</text>
  <text x="80" y="372" font-family="Segoe UI, Arial, sans-serif" font-size="27" fill="#cfd4d1">Finds bugs in the AI tools companies rely on and fixes them upstream.</text>
  <g font-family="Segoe UI, Arial, sans-serif">
    <text x="80" y="500" font-size="64" font-weight="700" fill="#ecebe6">${prs}</text>
    <text x="80" y="540" font-size="22" fill="#9ba39f">fixes merged upstream</text>
    <text x="400" y="500" font-size="64" font-weight="700" fill="#ecebe6">${projects}</text>
    <text x="400" y="540" font-size="22" fill="#9ba39f">open-source projects</text>
    <text x="720" y="500" font-size="64" font-weight="700" fill="#ecebe6">200+</text>
    <text x="720" y="540" font-size="22" fill="#9ba39f">code reviews given</text>
  </g>
  <text x="1120" y="590" text-anchor="end" font-family="Consolas, monospace" font-size="22" fill="#6fd3b4">github.com/1AbdullahButt</text>
</svg>`;

const png = new Resvg(svg, { font: { loadSystemFonts: true, defaultFontFamily: 'Segoe UI' } }).render().asPng();
writeFileSync(new URL('../public/og.png', import.meta.url), png);
console.log(`wrote public/og.png (${png.length} bytes)`);
