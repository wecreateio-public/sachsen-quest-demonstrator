// one-off generator for public/icons/*.png from the map outline; needs Playwright Chromium
import fs from 'node:fs';
import path from 'node:path';

import { chromium } from '@playwright/test';

const root = path.join(import.meta.dirname, '..');
const outline = fs.readFileSync(path.join(root, 'src/content/outline.ts'), 'utf8');
const viewBox = outline.match(/OUTLINE_VIEWBOX = '([^']+)'/)[1];
const d = outline.match(/OUTLINE_PATH = '([^']+)'/)[1];
const [, , w, h] = viewBox.split(' ').map(Number);

// maskable icons keep their content inside the central 80 % safe zone
const svg = (size, maskable) => {
  const inner = size * (maskable ? 0.62 : 0.78);
  const scale = inner / Math.max(w, h);
  const [x, y] = [(size - w * scale) / 2, (size - h * scale) / 2];
  const radius = maskable ? 0 : size * 0.18;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="#0b5f73"/>
  <g transform="translate(${x} ${y}) scale(${scale})">
    <path d="${d}" fill="#fdfbf7" stroke="#fdfbf7" stroke-width="${8}" stroke-linejoin="round"/>
    <circle cx="${w * 0.36}" cy="${h * 0.72}" r="${w * 0.06}" fill="#b3471d"/>
    <circle cx="${w * 0.14}" cy="${h * 0.55}" r="${w * 0.06}" fill="#b3471d"/>
    <circle cx="${w * 0.5}" cy="${h * 0.38}" r="${w * 0.06}" fill="#b3471d"/>
  </g>
</svg>`;
};

const icons = [
  ['icon-192.png', 192, false],
  ['icon-512.png', 512, false],
  ['icon-maskable-512.png', 512, true],
];
fs.mkdirSync(path.join(root, 'public/icons'), { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const [name, size, maskable] of icons) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<body style="margin:0;background:transparent">${svg(size, maskable)}</body>`);
    await page.locator('svg').screenshot({ path: path.join(root, 'public/icons', name), omitBackground: true });
  }
} finally {
  await browser.close();
}
console.log(`icons written to public/icons`);
