// Cross-platform "KEY=value command": node scripts/with-env.mjs SHOW_DEMO=true -- npm run build
import { spawnSync } from 'node:child_process';
const args = process.argv.slice(2);
const sep = args.indexOf('--');
const env = { ...process.env };
for (const kv of args.slice(0, sep)) {
  const [k, ...v] = kv.split('=');
  env[k] = v.join('=');
}
const [cmd, ...rest] = args.slice(sep + 1);
const r = spawnSync(cmd, rest, { stdio: 'inherit', env, shell: true });
process.exit(r.status ?? 1);
