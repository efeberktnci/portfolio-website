// Shared helpers for the content scripts (no dependencies).
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

export const ROOT = process.cwd();
export const rel = (p) => relative(ROOT, p).replace(/\\/g, '/');

export function walk(dir, skip = /node_modules|\.git$|[\\/]dist$|\.astro$|test-results|playwright-report/) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (skip.test(p)) continue;
    const s = statSync(p);
    if (s.isDirectory()) out.push(...walk(p, skip));
    else out.push(p);
  }
  return out;
}

/** Minimal frontmatter reader: top-level `key: value` scalars only. */
export function frontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  const data = {};
  if (!m) return { data, body: text };
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_]\w*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^".*"$|^'.*'$/.test(v)) v = v.slice(1, -1);
    else if (v === 'true' || v === 'false') v = v === 'true';
    else if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    data[kv[1]] = v;
  }
  return { data, body: text.slice(m[0].length) };
}

export const read = (p) => readFileSync(p, 'utf8');
