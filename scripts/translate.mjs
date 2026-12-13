#!/usr/bin/env node
/**
 * npm run translate: writes the Turkish copy of every content file.
 *
 * For each src/content/<collection>/<name>.md (or .yaml) it keeps a sibling
 * <name>.tr.md (.tr.yaml). The translation records the source's hash in
 * `sourceHash`, so it is redone only when the English file changes.
 * Translations written by hand without a hash are adopted as they are.
 *
 *   npm run translate            translate what is missing or out of date
 *   npm run translate -- --dry   only list what would be translated
 *
 * Credentials: `ant auth login`, or ANTHROPIC_API_KEY (GitHub Actions secret).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';

const ROOT = 'src/content';
const DRY = process.argv.includes('--dry');

/** Frontmatter fields that are prose, per collection. Everything else comes from the original. */
const FIELDS = {
  machines: 'summary, techniques (array of strings)',
  writeups: 'title, description, coverAlt',
  projects: 'title, description, coverAlt, screenshots (array of {alt, caption}, same order and length as the source)',
  notes: 'title, description',
  research: 'title, description, coverAlt, attachments (array of {label}, same order and length as the source)',
  journey: 'title, description',
  certifications: 'name',
};

const SYSTEM = `You translate content files of a cybersecurity portfolio website from English into Turkish.

Output the complete Turkish file and nothing else: no explanations, no surrounding code fence.

File format:
- Markdown files: a YAML frontmatter block between --- lines, then the body. YAML files: only YAML.
- The translated frontmatter contains ONLY the prose fields listed in the request, and only those present in the source. Leave out every other field (dates, tags, links, images, flags, etc.). Keep the YAML valid; quote strings with double quotes.
- Translate the whole body. Never summarize, shorten or skip anything.

Style and rules:
- Natural, fluent Turkish, as written by a Turkish computer engineering student documenting their own work. Keep first person where the source uses it ("taradım", "buldum").
- Keep code blocks, inline code, commands, file paths, URLs, image paths, HTML, and product or tool names exactly as they are. Translate image alt text.
- Use the security terms Turkish practitioners use: shell, payload, exploit, writeup, hash, token, port, root stay as they are; flag = bayrak, firewall = güvenlik duvarı, brute force = kaba kuvvet, privilege escalation = yetki yükseltme. Never translate "shell" as "kabuk".
- Put Turkish suffixes after an apostrophe (’) on foreign words: Nmap’in, SSH’a.
- Keep the Markdown structure: headings, lists, tables, callout syntax such as > [!NOTE].
- Keep literal lab answers and flag placeholders unchanged.`;

const hash = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

function* sources(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* sources(p);
    else if (/\.(md|mdx|ya?ml)$/.test(e.name) && !/\.tr\.\w+$/.test(e.name)) yield p;
  }
}
const trPath = (p) => p.replace(/\.(md|mdx|ya?ml)$/, '.tr.$1');
const readHash = (text) => text.match(/^sourceHash:\s*"?([0-9a-f]+)"?\s*$/m)?.[1];

function withHash(text, h, isYaml) {
  const line = `sourceHash: "${h}"`;
  if (readHash(text)) return text.replace(/^sourceHash:.*$/m, line);
  if (isYaml) return `${line}\n${text.trimStart()}`;
  return text.replace(/^---\r?\n/, `---\n${line}\n`);
}

const todo = [];
for (const [collection] of Object.entries(FIELDS)) {
  const dir = path.join(ROOT, collection);
  if (!fs.existsSync(dir)) continue;
  for (const src of sources(dir)) {
    let text;
    try {
      text = fs.readFileSync(src, 'utf8');
    } catch {
      console.warn(`! cannot read ${src}, skipped`);
      continue;
    }
    const h = hash(text);
    const tr = trPath(src);
    const isYaml = /\.ya?ml$/.test(src);
    if (fs.existsSync(tr)) {
      const current = fs.readFileSync(tr, 'utf8');
      const old = readHash(current);
      if (old === h) continue;
      if (!old) {
        // Existing translation from before hashes: adopt it.
        if (!DRY) fs.writeFileSync(tr, withHash(current, h, isYaml));
        continue;
      }
    }
    todo.push({ src, tr, text, h, isYaml, collection });
  }
}

if (!todo.length) {
  console.log('All translations are up to date.');
  process.exit(0);
}
console.log(`${todo.length} file(s) to translate:\n${todo.map((t) => `  ${t.src}`).join('\n')}`);
if (DRY) process.exit(0);

const client = new Anthropic();

async function translate({ text, isYaml, collection }) {
  const stream = client.beta.messages.stream({
    model: 'claude-opus-5-5',
    max_tokens: 64000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'medium' },
    system: SYSTEM,
    messages: [
      {
        role: 'user',
        content: `Collection: ${collection}\nFormat: ${isYaml ? 'YAML' : 'Markdown with frontmatter'}\nProse frontmatter fields to translate: ${FIELDS[collection]}\n\nSource file:\n\n${text}`,
      },
    ],
  });
  const msg = await stream.finalMessage();
  if (msg.stop_reason === 'refusal') throw new Error('the model declined');
  if (msg.stop_reason === 'max_tokens') throw new Error('output was cut off');
  const out = msg.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('')
    .replace(/^```\w*\n([\s\S]*)\n```\s*$/, '$1')
    .trim();
  if (!isYaml && !out.startsWith('---')) throw new Error('no frontmatter in the answer');
  return out + '\n';
}

let failed = 0;
const queue = [...todo];
async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    try {
      const out = await translate(job);
      fs.writeFileSync(job.tr, withHash(out, job.h, job.isYaml));
      console.log(`✓ ${job.tr}`);
    } catch (e) {
      failed++;
      console.error(`✖ ${job.src}: ${e.message}`);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
if (failed) {
  console.error(`${failed} file(s) failed.`);
  process.exit(1);
}
