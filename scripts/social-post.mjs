#!/usr/bin/env node
/**
 * Social post kit for one entry:   npm run social -- writeups/halcyon
 * Prints ready-to-edit captions for LinkedIn and Instagram and the paths of
 * the generated images (landscape OG card + portrait 1080×1350 card).
 * Requires a build first (npm run build) for the images.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read, frontmatter } from './lib.mjs';

const target = process.argv[2];
const TYPES = { machines: 'machine', writeups: 'writeup', projects: 'project', research: 'research', notes: 'note' };
if (!target || !TYPES[target.split('/')[0]]) {
  console.error('Usage: npm run social -- <machines|writeups|projects|research|notes>/<id>');
  process.exit(1);
}
const [col, ...rest] = target.split('/');
const id = rest.join('/');
const file = ['.md', '.mdx'].map((e) => join(ROOT, 'src', 'content', col, id + e)).find(existsSync);
if (!file) {
  console.error(`No entry at src/content/${target}.md`);
  process.exit(1);
}
const { data } = frontmatter(read(file));
const cfg = read(join(ROOT, 'src', 'site.config.ts'));
const siteUrl = process.env.SITE_URL || /url:\s*'([^']+)'/.exec(cfg)?.[1] || 'https://efeberktnci.vercel.app';
const url = `${siteUrl.replace(/\/$/, '')}/${col}/${id}/`;
const title = data.title || data.name;
const tags = (Array.isArray(data.tags) ? data.tags : []).map((t) => '#' + String(t).replace(/[^a-z0-9]/gi, ''));
const kind = TYPES[col];

const templates = {
  machine: `Rooted ${title} (${data.os ?? ''} · ${data.difficulty ?? ''}).\n\nWhat it taught me:\n• \n• \n• \n\nNotes → ${url}`,
  writeup: `New writeup: ${title}\n\n${data.description ?? ''}\n\nThe part I'd do differently next time: …\n\nFull walkthrough + defensive recommendations → ${url}`,
  project: `Shipped: ${title}\n\n${data.description ?? ''}\n\nWhy I built it: …\nHow it works: …\n\nCase study → ${url}`,
  research: `New research: ${title}\n\n${data.description ?? ''}\n\nKey finding: …\n\nRead it → ${url}`,
  note: `TIL — ${title}\n\n${data.description ?? ''}\n\n${url}`,
};

console.log('\n── LinkedIn ─────────────────────────────────────────');
console.log(`${templates[kind]}\n\n${[...tags, '#cybersecurity', '#infosec'].join(' ')}`);
console.log('\n── Instagram (link in bio) ──────────────────────────');
console.log(`${templates[kind].replace(url, 'link in bio')}\n.\n${[...tags, '#cybersecurity', '#ethicalhacking', '#infosec', '#pentesting'].join(' ')}`);
console.log('\n── Timelapse caption ────────────────────────────────');
console.log(`${title} — full run, sped up. Music: [credit, licensed/royalty-free only].\nWriteup: ${url}`);
console.log('\n── Images (after npm run build) ─────────────────────');
console.log(`  Landscape 1200×630 : dist/og/${col}/${id}.png`);
console.log(`  Portrait 1080×1350 : dist/social/${col}/${id}.png\n`);
