# Notes for Claude

The site is bilingual: English at `/...`, Turkish at `/tr/...`.

## Every content change needs its Turkish copy

When you add or change a file under `src/content/<collection>/`, write or update its
sibling `.tr.md` (`.tr.yaml` for YAML) in the same change. No API key is used for
translation; you write it yourself. Follow `TRANSLATING.md`.

Check before finishing: `node scripts/translate.mjs --dry` lists content with a
missing or outdated Turkish copy (it only reads, it does not call any API).
Then run `npm run build`.
