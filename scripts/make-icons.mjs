// Laver app-ikonerne ud fra favicon.svg. Kør: node scripts/make-icons.mjs
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const svg = await readFile('public/favicon.svg', 'utf8');
const square = svg.replace('rx="22"', 'rx="0"');
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [file, size, art] of [
  ['icon-192.png', 192, svg], ['icon-512.png', 512, svg],
  ['icon-maskable-512.png', 512, square], ['apple-touch-icon.png', 180, square],
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${art}`);
  await page.screenshot({ path: `public/${file}`, omitBackground: true });
}
await browser.close();
