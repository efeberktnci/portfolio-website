#!/usr/bin/env node
/**
 * Offline link checker for the built site (dist/). Verifies every internal
 * href/src points at a file that exists and every #fragment points at an id.
 * External links are listed, not fetched (keeps the check fast and offline).
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from 'node:path';
import { ROOT, walk, rel } from './lib.mjs';

const DIST = join(ROOT, 'dist');
if (!existsSync(DIST)) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}
const pages = walk(DIST, /node_modules/).filter((f) => f.endsWith('.html'));
const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};
const isFile = (c) => existsSync(c) && statSync(c).isFile();
const resolve = (path) => {
  const p = decodeURIComponent(path.split("?")[0]);
  return [join(DIST, p), join(DIST, p, "index.html"), join(DIST, p + ".html")].find(isFile);
};

const broken = [];
const external = new Set();
let checked = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const pageUrl = '/' + rel(page).replace(/^dist\//, '').replace(/index\.html$/, '');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (/^(mailto:|tel:|data:|javascript:)/.test(url)) continue;
    if (/^https?:\/\//.test(url)) {
      external.add(url);
      continue;
    }
    if (url.startsWith('//')) continue;
    checked++;
    const [path, frag] = url.split('#');
    const target = path === '' ? page : resolve(path.startsWith('/') ? path : new URL(path, 'http://x' + pageUrl).pathname);
    if (!target) {
      broken.push(`${pageUrl} → ${url}`);
      continue;
    }
    if (frag && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(frag))) broken.push(`${pageUrl} → ${url} (missing #${frag})`);
  }
}
console.log(`Checked ${checked} internal links across ${pages.length} pages; ${external.size} unique external links (not fetched).`);
if (broken.length) {
  console.log(`\n✖ ${broken.length} broken link(s):`);
  broken.forEach((b) => console.log('  ' + b));
  process.exit(1);
}
console.log('✔ No broken internal links.');
