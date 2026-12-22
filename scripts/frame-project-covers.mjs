/**
 * Frames the real screenshots in src/assets/projects/screens/ as project covers.
 * Every cover gets the same backdrop and size, so the cards and the homepage slideshow look alike.
 * Run: node scripts/frame-project-covers.mjs
 */
import { readdirSync, readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const from = 'src/assets/projects/screens';
const to = 'src/assets/projects/covers';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
for (const file of readdirSync(from).filter((f) => f.endsWith('.png'))) {
  const src = `data:image/png;base64,${readFileSync(`${from}/${file}`).toString('base64')}`;
  // The shot stays inside the middle 16:9 area, so a 16:9 slot never cuts it.
  await page.setContent(`<body style="margin:0;height:1000px;display:grid;place-items:center;background:radial-gradient(900px 560px at 50% 0,#2a1a4d,transparent),#0e0d13">
    <img src="${src}" style="border-radius:14px;outline:1px solid rgb(255 255 255/.14);box-shadow:0 30px 80px rgb(0 0 0/.6)">`);
  await page.locator('img').evaluate(async (i) => {
    await i.decode();
    i.width = Math.round(Math.min(1450, (824 * i.naturalWidth) / i.naturalHeight));
  });
  await page.screenshot({ path: `${to}/${file}` });
  console.log(file);
}
await browser.close();
