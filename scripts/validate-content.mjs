#!/usr/bin/env node
/**
 * Publication-policy checks that a schema can't express. Schema validation
 * itself happens in `astro build` (src/content.config.ts).
 *
 *  ✖ errors (exit 1): writeup for an ACTIVE machine that isn't a draft,
 *    something that looks like a captured flag, private keys.
 *  ⚠ warnings: unredacted-looking credentials, missing defensive section,
 *    demo content you may have forgotten to delete.
 */
import { join } from 'node:path';
import { ROOT, walk, read, frontmatter, rel } from './lib.mjs';

const C = join(ROOT, 'src', 'content');
const errors = [];
const warns = [];
const files = walk(C).filter((f) => /\.(md|mdx|ya?ml)$/.test(f));

const machines = new Map();
for (const f of files.filter((f) => f.includes(`${join('content', 'machines')}`))) {
  const id = rel(f).replace(/^src\/content\/machines\//, '').replace(/\.mdx?$/, '');
  machines.set(id, frontmatter(read(f)).data);
}

const FLAG = /\b(HTB|THM|FLAG|CTF)\{[^}\s]{4,}\}/i;
const HASHFLAG = /(user|root)\.txt[^\n]{0,80}\n?[^\n]{0,20}\b[a-f0-9]{32}\b/i;
const CRED = /(?<![A-Za-z])(password|passwd|pwd|secret|token)\s*[:=]\s*['"]?(?!<|\*|x{3}|redacted|REDACTED|\.\.\.|\[)[^\s'"`]{6,}/i;

for (const f of files) {
  const text = read(f);
  const { data, body } = frontmatter(text);
  const r = rel(f);
  const live = data.draft !== true;

  if (FLAG.test(text)) errors.push(`${r}: contains something that looks like a captured flag. Remove it.`);
  if (HASHFLAG.test(text)) errors.push(`${r}: a 32-hex value next to user.txt/root.txt looks like a flag. Redact it.`);
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(text)) errors.push(`${r}: contains a private key block.`);
  if (CRED.test(body)) warns.push(`${r}: possible plaintext credential (${CRED.exec(body)[0].slice(0, 40)}…). Redact unless it's a deliberate lab default.`);

  if (r.startsWith('src/content/writeups/')) {
    const m = typeof data.machine === 'string' ? data.machine : undefined;
    if (m && !machines.has(m)) errors.push(`${r}: machine "${m}" does not exist in src/content/machines/.`);
    if (m && machines.get(m)?.machineState === 'active' && live)
      errors.push(`${r}: machine "${m}" is ACTIVE. Writeups for active machines must stay drafts (the site also refuses to render them).`);
    if (live && !/defensive|defen[cs]e|mitigation|remediation/i.test(body)) warns.push(`${r}: no defensive recommendations section.`);
  }
  if (data.demo === true) warns.push(`${r}: demo content (hidden in production; delete when you have real entries).`);
}

const demoCount = warns.filter((w) => w.includes('demo content')).length;
const otherWarns = warns.filter((w) => !w.includes('demo content'));
for (const w of otherWarns) console.log(`  ⚠ ${w}`);
if (demoCount) console.log(`  ⚠ ${demoCount} demo entries present (excluded from production builds).`);
for (const e of errors) console.log(`  ✖ ${e}`);
console.log(errors.length ? `\nContent validation failed: ${errors.length} error(s).` : `\n✔ Content policy checks passed (${files.length} files).`);
process.exit(errors.length ? 1 : 0);
