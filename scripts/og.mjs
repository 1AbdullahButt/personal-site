// Renders public/og.png (1200x630) in the site's light editorial style. Run: npm run og -- <prs> <projects>
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';

const prs = process.argv[2] || '78';
const projects = process.argv[3] || '49';
const serif = 'Georgia, Times New Roman, serif';
const mono = 'Consolas, Courier New, monospace';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f6f2ea"/>
  <rect x="64" y="64" width="1072" height="502" fill="none" stroke="#ddd5c6" stroke-width="2"/>
  <text x="112" y="140" font-family="${mono}" font-size="22" letter-spacing="2" fill="#6f6a60">AI PRODUCT ENGINEER</text>
  <circle cx="452" cy="133" r="6" fill="#1d5c46"/>
  <text x="470" y="140" font-family="${mono}" font-size="22" letter-spacing="2" fill="#1d5c46">OPEN TO REMOTE ROLES</text>
  <text x="108" y="262" font-family="${serif}" font-size="92" fill="#1c1a16" letter-spacing="-2">Muhammad Abdullah</text>
  <text x="108" y="362" font-family="${serif}" font-size="92" font-style="italic" fill="#1d5c46" letter-spacing="-2">Butt</text>
  <line x1="112" y1="420" x2="1088" y2="420" stroke="#ddd5c6" stroke-width="2"/>
  <text x="112" y="488" font-family="${serif}" font-size="38" fill="#1c1a16"><tspan fill="#1d5c46">${prs}</tspan> fixes merged into <tspan fill="#1d5c46">${projects}</tspan> open-source projects</text>
  <text x="112" y="530" font-family="${mono}" font-size="22" fill="#6f6a60">Microsoft · Google · NVIDIA · Grafana</text>
  <text x="1088" y="530" text-anchor="end" font-family="${mono}" font-size="22" fill="#1d5c46">github.com/1AbdullahButt</text>
</svg>`;

const png = new Resvg(svg, { font: { loadSystemFonts: true, defaultFontFamily: 'Georgia' } }).render().asPng();
writeFileSync(new URL('../public/og.png', import.meta.url), png);
console.log(`wrote public/og.png (${png.length} bytes)`);
