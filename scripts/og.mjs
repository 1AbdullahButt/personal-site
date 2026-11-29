// Renders public/og.png (1200x630) in the site's grey and red style. Run: npm run og -- <prs> <projects>
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';

const prs = process.argv[2] || '78';
const projects = process.argv[3] || '49';
const wide = 'Arial Black, Arial, sans-serif';
const sans = 'Arial, Helvetica, sans-serif';
const word = (y, extra) => `<text x="600" y="${y}" text-anchor="middle" font-family="${wide}" font-weight="900" font-size="150" letter-spacing="2" ${extra}>ABDULLAH</text>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#dcdcda"/>
  <rect x="505" y="60" width="190" height="400" fill="#e0482f"/>
  <g transform="translate(-40 96) skewX(-22) scale(1 0.5)">${word(300, 'fill="none" stroke="#111" stroke-width="2"')}</g>
  <g transform="translate(60 268) skewX(18) scale(1 0.42)">${word(300, 'fill="none" stroke="#111" stroke-width="2"')}</g>
  ${word(330, 'fill="#111"')}
  <text x="80" y="110" font-family="${wide}" font-weight="900" font-size="26" fill="#111">WELCOME, I'M</text>
  <text x="80" y="500" font-family="${sans}" font-weight="700" font-size="20" letter-spacing="2" fill="#111">MUHAMMAD ABDULLAH BUTT</text>
  <text x="1120" y="500" text-anchor="end" font-family="${sans}" font-weight="700" font-size="20" letter-spacing="2" fill="#111">AI PRODUCT ENGINEER</text>
  <rect x="80" y="524" width="1040" height="3" fill="#111"/>
  <text x="80" y="572" font-family="${sans}" font-size="26" fill="#111">${prs} fixes merged into ${projects} open-source projects</text>
  <text x="1120" y="572" text-anchor="end" font-family="${sans}" font-size="22" fill="#111">github.com/1AbdullahButt</text>
</svg>`;

const png = new Resvg(svg, { font: { loadSystemFonts: true, defaultFontFamily: 'Arial' } }).render().asPng();
writeFileSync(new URL('../public/og.png', import.meta.url), png);
console.log(`wrote public/og.png (${png.length} bytes)`);
