#!/usr/bin/env node
/**
 * npm run publish — the only command you need to ship new content.
 *
 *  1. validates content policy      (scripts/validate-content.mjs)
 *  2. scans for secrets             (scripts/scan-secrets.mjs)
 *  3. runs the production build     (astro build + pagefind; schema validation)
 *  4. checks internal links         (scripts/check-links.mjs)
 *  5. shows what will be committed and ASKS before committing & pushing
 *
 * Cloudflare Pages then rebuilds and deploys automatically from GitHub.
 */
import { spawnSync, execSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';

const run = (label, cmd) => {
  console.log(`\n\x1b[35m▸ ${label}\x1b[0m`);
  const r = spawnSync(cmd, { stdio: 'inherit', shell: true, env: { ...process.env, SHOW_DEMO: 'false' } });
  if (r.status !== 0) {
    console.error(`\n✖ ${label} failed — nothing was published.`);
    process.exit(r.status ?? 1);
  }
};
const git = (args) => execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();

run('Content policy', 'node scripts/validate-content.mjs');
run('Secret scan', 'node scripts/scan-secrets.mjs');
run('Production build', 'npm run build');
run('Link check', 'node scripts/check-links.mjs');

let branch, status, remote;
try {
  branch = git('rev-parse --abbrev-ref HEAD');
  status = git('status --porcelain');
  remote = git('remote get-url origin');
} catch {
  console.error('\n✖ This folder is not a git repository with an "origin" remote yet. See DEPLOYMENT.md §1.');
  process.exit(1);
}

if (!status) {
  console.log('\n✔ Build is green and there is nothing new to commit.');
  process.exit(0);
}
console.log(`\nChanges to publish (branch ${branch} → ${remote}):\n`);
console.log(status.split('\n').map((l) => '  ' + l).join('\n'));

const rl = createInterface({ input: process.stdin, output: process.stdout });
const msg = (await rl.question('\nCommit message (Enter for "content: update"): ')).trim() || 'content: update';
const ok = (await rl.question(`Commit and push to ${branch}? This makes the changes public. [y/N] `)).trim();
rl.close();
if (!/^y(es)?$/i.test(ok)) {
  console.log('Aborted. Nothing was committed or pushed.');
  process.exit(0);
}
execSync('git add -A', { stdio: 'inherit' });
execSync(`git commit -m ${JSON.stringify(msg)}`, { stdio: 'inherit' });
execSync(`git push origin ${branch}`, { stdio: 'inherit' });
console.log('\n✔ Pushed. Cloudflare Pages will build and deploy in ~1–2 minutes (Dashboard → Workers & Pages → your project → Deployments).');
