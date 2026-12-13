# Turkish translations

Every content file `src/content/<collection>/<name>.md` has a Turkish sibling
`<name>.tr.md` (YAML files: `<name>.tr.yaml`). If it is missing, the Turkish site
shows the English text instead, so nothing breaks, but write it.

## Which frontmatter fields go in the `.tr` file

Only these. Everything else (dates, tags, links, images...) comes from the English file.

| Collection | Fields |
|---|---|
| machines | summary, techniques |
| writeups | title, description, coverAlt |
| projects | title, description, coverAlt, screenshots (alt, caption) |
| notes | title, description |
| research | title, description, coverAlt, attachments (label) |
| journey | title, description |
| certifications | name |

Then the whole body, translated.

## Rules

- Natural Turkish, first person where the English uses it.
- Code, commands, paths, URLs and tool names stay as they are.
- shell, payload, exploit, writeup, hash, token, port, root stay English.
  "shell" is never "kabuk". flag = bayrak, privilege escalation = yetki yükseltme.
- Suffixes on foreign words after ’ : Nmap’in, SSH’a.

## With ChatGPT (free)

Paste this, then the English file:

```
Translate this content file of my cybersecurity portfolio into Turkish.
Output only the complete file, in a code block.
- Frontmatter: keep ONLY these fields, translated: <fields from the table above>.
  Drop all other fields.
- Translate the whole body, do not shorten anything.
- Keep code, commands, paths, URLs, image paths and tool names unchanged.
- shell, payload, exploit, writeup, hash, token, port, root stay in English;
  never translate "shell" as "kabuk". flag = bayrak.
- Put Turkish suffixes after ’ on foreign words (Nmap’in).
- Natural Turkish, first person like the original.
```

Save the answer next to the English file as `<name>.tr.md`.

## With Claude Code (free with your subscription)

Just say "add this post" or "update this post": the rule in `CLAUDE.md` makes
Claude write the Turkish copy in the same change.

## Optional: fully automatic

`.github/workflows/translate.yml` translates on every push, but only if the
repository has an `ANTHROPIC_API_KEY` secret (paid). Without it the workflow
skips quietly.
