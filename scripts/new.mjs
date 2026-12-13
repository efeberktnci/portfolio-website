#!/usr/bin/env node
/**
 * Interactive content generator.
 *   npm run new:machine | new:writeup | new:project | new:note | new:research | new:media | new:journey | new:cert
 *
 * Asks a few questions, then writes a correctly structured file from
 * templates/<type>.md. Never overwrites an existing file. New entries start
 * as drafts (draft: true) — they show in `npm run dev` but are never built
 * until you flip the flag.
 */
import { createInterface } from 'node:readline/promises';
import { stdin, stdout, argv, exit } from 'node:process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const type = argv[2];
const ROOT = process.cwd();
const C = join(ROOT, 'src', 'content');
const today = new Date().toISOString().slice(0, 10);

const rl = createInterface({ input: stdin, output: stdout });
const ask = async (q, def = '') => {
  const a = (await rl.question(`  ${q}${def ? ` \x1b[2m(${def})\x1b[0m` : ''}: `)).trim();
  return a || def;
};
const choose = async (q, options, def) => {
  const a = await ask(`${q} [${options.join('/')}]`, def);
  if (!options.includes(a)) {
    console.log(`  → "${a}" is not one of ${options.join(', ')}; using ${def}`);
    return def;
  }
  return a;
};
const yes = async (q, def = 'n') => /^y/i.test(await ask(`${q} [y/n]`, def));
const list = (s) =>
  s
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
const yamlList = (arr) => (arr.length ? `[${arr.map((x) => JSON.stringify(x)).join(', ')}]` : '[]');
const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
const ids = (dir) =>
  existsSync(join(C, dir))
    ? readdirSync(join(C, dir), { recursive: true })
        .map(String)
        .filter((f) => /\.mdx?$/.test(f))
        .map((f) => f.replace(/\\/g, '/').replace(/\.mdx?$/, ''))
    : [];
const fill = (tpl, vars) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? '');
const template = (name) => readFileSync(join(ROOT, 'templates', `${name}.md`), 'utf8');

function write(path, content) {
  if (existsSync(path)) {
    console.error(`\n  ✖ ${relative(ROOT, path)} already exists — choose another name.\n`);
    exit(1);
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log(`\n  ✔ Created ${relative(ROOT, path)}`);
  console.log('    It starts as a draft. Preview with `npm run dev`, set `draft: false` when ready, then `npm run publish`.\n');
}

const generators = {
  async machine() {
    const name = await ask('Machine name');
    const slug = await ask('Slug', slugify(name));
    const platform = await choose('Platform', ['hackthebox', 'tryhackme', 'portswigger', 'letsdefend', 'vulnhub', 'lab', 'other'], 'hackthebox');
    const os = await choose('Operating system', ['linux', 'windows', 'freebsd', 'other'], 'linux');
    const difficulty = await choose('Difficulty', ['easy', 'medium', 'hard', 'insane'], 'easy');
    const machineState = platform === 'lab' ? 'n/a' : await choose('Is the machine active or retired on the platform?', ['active', 'retired'], 'retired');
    if (machineState === 'active') console.log('  ⚠ Active machine: no writeup will ever be published for it until you mark it retired.');
    const status = await choose('Your progress', ['completed', 'in-progress', 'abandoned'], 'completed');
    const completed = status === 'completed' ? await ask('Completion date (YYYY-MM-DD)', today) : '';
    const userOwned = await yes('User / foothold obtained?', status === 'completed' ? 'y' : 'n');
    const rootOwned = await yes('Root / administrator obtained?', status === 'completed' ? 'y' : 'n');
    const techniques = list(await ask('Techniques learned (comma-separated)'));
    const tools = list(await ask('Tools used (comma-separated)'));
    const tags = list(await ask('Tags (comma-separated, lowercase)', os));
    const officialUrl = await ask('Official machine URL (optional)');
    write(
      join(C, 'machines', `${slug}.md`),
      fill(template('machine'), {
        name: JSON.stringify(name),
        platform,
        os,
        difficulty,
        machineState,
        status,
        completed: completed ? `completed: ${completed}` : '# completed: YYYY-MM-DD',
        userOwned,
        rootOwned,
        techniques: yamlList(techniques),
        tools: yamlList(tools),
        tags: yamlList(tags),
        officialUrl: officialUrl ? `officialUrl: ${JSON.stringify(officialUrl)}` : '# officialUrl: https://…',
      }),
    );
  },

  async writeup() {
    const machines = ids('machines');
    const title = await ask('Title');
    const slug = await ask('Slug', slugify(title));
    if (machines.length) console.log(`  Machines: ${machines.join(', ')}`);
    const machine = await ask('Machine slug (blank for none)');
    if (machine && !machines.includes(machine)) console.log(`  ⚠ No machine "${machine}" yet — create it with npm run new:machine or the build will fail.`);
    // Without a machine, the writeup carries its own platform / OS / difficulty
    // (e.g. a PortSwigger lab) so the archive tabs and filters can place it.
    let own = '';
    if (!machine) {
      const platform = await choose('Platform', ['hackthebox', 'tryhackme', 'portswigger', 'letsdefend', 'vulnhub', 'lab', 'other'], 'portswigger');
      const os = await choose('OS (or other)', ['linux', 'windows', 'freebsd', 'other'], 'other');
      const difficulty = await choose('Difficulty', ['easy', 'medium', 'hard', 'insane'], 'easy');
      own = `\nplatform: ${platform}\nos: ${os}\ndifficulty: ${difficulty}`;
    }
    const description = await ask('One-sentence description (≤ 260 chars)');
    const tags = list(await ask('Tags (comma-separated)'));
    write(
      join(C, 'writeups', `${slug}.md`),
      fill(template('writeup'), {
        title: JSON.stringify(title),
        description: JSON.stringify(description),
        machine: (machine ? `machine: ${machine}` : '# machine: machine-slug') + own,
        date: today,
        tags: yamlList(tags),
      }),
    );
  },

  async project() {
    const title = await ask('Project name');
    const slug = await ask('Slug', slugify(title));
    const description = await ask('One-sentence description (≤ 260 chars)');
    const category = await choose('Category', ['security-tool', 'automation', 'networking', 'monitoring', 'web', 'open-source', 'experiment', 'software'], 'security-tool');
    const status = await choose('Status', ['active', 'maintained', 'completed', 'archived', 'experimental'], 'active');
    const stack = list(await ask('Technology stack (comma-separated)'));
    const repo = await ask('Repository URL (optional)');
    const live = await ask('Live demo URL (optional)');
    const tags = list(await ask('Tags (comma-separated)'));
    write(
      join(C, 'projects', `${slug}.md`),
      fill(template('project'), {
        title: JSON.stringify(title),
        description: JSON.stringify(description),
        category,
        status,
        date: today,
        stack: yamlList(stack),
        repo: repo ? `repo: ${JSON.stringify(repo)}` : '# repo: https://github.com/…',
        live: live ? `live: ${JSON.stringify(live)}` : '# live: https://…',
        tags: yamlList(tags),
      }),
    );
  },

  async note() {
    const existing = existsSync(join(C, 'notes')) ? readdirSync(join(C, 'notes'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : [];
    const title = await ask('Title');
    if (existing.length) console.log(`  Categories: ${existing.join(', ')}`);
    const category = slugify(await ask('Category folder (nested allowed: web/injection)', existing[0] ?? 'general')).replace(/-?\/-?/g, '/') || 'general';
    const slug = await ask('Slug', slugify(title));
    const description = await ask('Short description (optional)');
    const tags = list(await ask('Tags (comma-separated)', category.split('/')[0]));
    write(
      join(C, 'notes', ...category.split('/'), `${slug}.md`),
      fill(template('note'), { title: JSON.stringify(title), description: JSON.stringify(description), date: today, tags: yamlList(tags) }),
    );
  },

  async research() {
    const title = await ask('Title');
    const slug = await ask('Slug', slugify(title));
    const description = await ask('Abstract in one or two sentences (≤ 300 chars)');
    const kind = await choose('Kind', ['vulnerability-research', 'experiment', 'tool-comparison', 'defensive-analysis', 'deep-dive', 'disclosure'], 'deep-dive');
    if (kind === 'disclosure') console.log('  ⚠ Only publish a disclosure after the vendor has fixed it and you are authorized to publish.');
    const tags = list(await ask('Tags (comma-separated)'));
    write(
      join(C, 'research', `${slug}.md`),
      fill(template('research'), { title: JSON.stringify(title), description: JSON.stringify(description), kind, date: today, tags: yamlList(tags) }),
    );
  },

  async media() {
    const title = await ask('Title');
    const slug = await ask('Slug', slugify(title));
    const description = await ask('Description (≤ 300 chars)');
    const kind = await choose('Kind', ['timelapse', 'completion', 'demo', 'showcase', 'clip'], 'timelapse');
    const orientation = await choose('Orientation', ['landscape', 'portrait'], kind === 'clip' ? 'portrait' : 'landscape');
    const duration = await ask('Duration (m:ss)', '');
    const machines = ids('machines');
    if (machines.length) console.log(`  Machines: ${machines.join(', ')}`);
    const machine = await ask('Related machine slug (optional)');
    const writeup = await ask('Related writeup slug (optional)');
    const youtubeId = await ask('YouTube video id, 11 chars (optional)');
    const youtube = await ask('YouTube URL (optional)');
    const instagram = await ask('Instagram URL (optional)');
    const linkedin = await ask('LinkedIn URL (optional)');
    const links = [youtube && `  youtube: ${JSON.stringify(youtube)}`, instagram && `  instagram: ${JSON.stringify(instagram)}`, linkedin && `  linkedin: ${JSON.stringify(linkedin)}`].filter(Boolean);
    write(
      join(C, 'media', `${slug}.md`),
      fill(template('media'), {
        title: JSON.stringify(title),
        description: JSON.stringify(description),
        kind,
        orientation,
        duration: duration ? `duration: "${duration}"` : '# duration: "4:12"',
        date: today,
        machine: machine ? `machine: ${machine}` : '# machine: machine-slug',
        writeup: writeup ? `writeup: ${writeup}` : '# writeup: writeup-slug',
        youtubeId: youtubeId ? `youtubeId: ${JSON.stringify(youtubeId)}` : '# youtubeId: "xxxxxxxxxxx"',
        links: links.length ? `links:\n${links.join('\n')}` : 'links: {}',
      }),
    );
  },

  async journey() {
    const title = await ask('Milestone');
    const date = await ask('Date (YYYY-MM-DD)', today);
    const kind = await choose('Kind', ['course', 'machine', 'certification', 'project', 'research', 'education', 'milestone'], 'milestone');
    const description = await ask('Description (optional)');
    const url = await ask('Link (optional)');
    const body = [`title: ${JSON.stringify(title)}`, `date: ${date}`, `kind: ${kind}`, description && `description: ${JSON.stringify(description)}`, url && `url: ${JSON.stringify(url)}`].filter(Boolean).join('\n');
    write(join(C, 'journey', `${date}-${slugify(title)}.yaml`), body + '\n');
  },

  async certification() {
    const name = await ask('Certification name');
    const issuer = await ask('Issuer');
    const status = await choose('Status', ['earned', 'in-progress', 'planned'], 'earned');
    const date = status === 'earned' ? await ask('Date earned (YYYY-MM-DD)', today) : '';
    const credentialUrl = await ask('Credential verification URL (optional)');
    const body = [`name: ${JSON.stringify(name)}`, `issuer: ${JSON.stringify(issuer)}`, `status: ${status}`, date && `date: ${date}`, credentialUrl && `credentialUrl: ${JSON.stringify(credentialUrl)}`]
      .filter(Boolean)
      .join('\n');
    write(join(C, 'certifications', `${slugify(name)}.yaml`), body + '\n');
  },
};

if (!generators[type]) {
  console.error(`Usage: node scripts/new.mjs <${Object.keys(generators).join('|')}>`);
  exit(1);
}
console.log(`\n  New ${type} — press Enter to accept defaults.\n`);
try {
  await generators[type]();
} finally {
  rl.close();
}
