#!/usr/bin/env node
/**
 * Pre-publish secret scanner. Scans every file that would be committed
 * (git-tracked + untracked-not-ignored when git is available; otherwise the
 * project tree minus node_modules/dist). Exit 1 on any finding.
 * Suppress a reviewed false positive by adding `secret-scan:ignore` on that line.
 */
import { execSync } from 'node:child_process';
import { join } from 'node:path';
import { ROOT, walk, read, rel } from './lib.mjs';

const RULES = [
  ['Private key', /-----BEGIN (RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY( BLOCK)?-----/],
  ['AWS access key', /\b(AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{36,}\b|\bgithub_pat_[A-Za-z0-9_]{40,}\b/],
  ['Slack token', /\bxox[abpors]-[A-Za-z0-9-]{10,}/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['Stripe key', /\b(sk|rk)_live_[0-9a-zA-Z]{20,}\b/],
  ['OpenAI/Anthropic key', /\bsk-(ant-)?[A-Za-z0-9_-]{32,}\b/],
  ['JWT', /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/],
  ['Generic secret assignment', /\b(api[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret)\b\s*[:=]\s*['"][A-Za-z0-9_\-\/+=]{16,}['"]/i],
  ['CTF flag', /\b(HTB|THM)\{[^}\s]{4,}\}/],
];
const FORBIDDEN_FILES = /(^|\/)(\.env(\..+)?|id_rsa|id_ed25519|.*\.pem|.*\.key|.*\.kdbx|.*\.ovpn|credentials\.json)$/i;
const BINARY = /\.(png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|mp4|webm|zip|pdf)$/i;

let files;
try {
  files = execSync('git ls-files --cached --others --exclude-standard', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] })
    .toString()
    .split('\n')
    .filter(Boolean)
    .map((f) => join(ROOT, f));
} catch {
  files = walk(ROOT);
}

const findings = [];
for (const f of files) {
  const r = rel(f);
  if (r === '.env.example') continue;
  if (FORBIDDEN_FILES.test(r)) findings.push(`${r}: file type must never be committed`);
  if (BINARY.test(r) || r === 'package-lock.json' || r.startsWith('scripts/scan-secrets')) continue;
  let text;
  try {
    text = read(f);
  } catch {
    continue;
  }
  text.split(/\r?\n/).forEach((line, i) => {
    if (line.includes('secret-scan:ignore')) return;
    for (const [name, re] of RULES) if (re.test(line)) findings.push(`${r}:${i + 1}: ${name}`);
  });
}

if (findings.length) {
  console.log('✖ Possible secrets found — nothing will be published:\n');
  findings.forEach((f) => console.log('  ' + f));
  console.log('\nRemove them (and rotate any real credential). For a reviewed false positive add `secret-scan:ignore` to that line.');
  process.exit(1);
}
console.log(`✔ Secret scan clean (${files.length} files).`);
