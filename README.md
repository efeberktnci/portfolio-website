# Personal cybersecurity research platform

A static, zero-cost personal site for a security practitioner: machine archive, penetration-testing writeups, knowledge base, research, project case studies, media gallery and a career timeline. Built with Astro, deployed on Vercel (free Hobby plan).

> **Status:** the site is complete and builds green, but the identity is placeholder (`Your Name` / `handle`). Fill in `src/site.config.ts`, delete the demo content, then deploy (see [DEPLOYMENT.md](DEPLOYMENT.md)).

## Quick start

```powershell
npm install
npm run dev            # http://localhost:4321 — drafts and demo content visible
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload. Drafts and demo content are shown. |
| `npm run build` | Production build (`dist/`) + Pagefind search index. No drafts, no demo. |
| `npm run build:demo` | Same build, but includes demo content (for testing layouts). |
| `npm run preview` | Production build, then serve it locally, with full-text search working. |
| `npm run new:machine` … `new:media` | Interactive generators for every content type. `new:journey` and `new:cert` too. |
| `npm run publish` | Validate → scan for secrets → build → check links → **ask** → commit & push. |
| `npm run check` | Type-check (`astro check`), content policy and secret scan. |
| `npm run links` | Offline broken-link check of `dist/`. |
| `npm run social -- writeups/<id>` | Prints LinkedIn/Instagram captions and paths to the generated share images. |
| `npm run test:full` | Demo build + link check + Playwright browser suite (`npx playwright install chromium` once first). |
| `npm run audit` | `npm audit` of production dependencies. |

## Where things live

```
src/
  site.config.ts        ← ALL personal identity, links, copy, flags, nav
  content.config.ts     ← validated schemas for every content type
  content/
    machines/ writeups/ projects/ notes/<category>/ research/ media/
    journey/ (yaml) certifications/ (yaml)
  components/           ← reusable UI (Header, Footer, MachineTable, Sigil, Toc, …)
  layouts/              ← BaseLayout (SEO/shell), ArticleLayout (writeups/research/notes)
  pages/                ← routes; archives + [...slug] detail pages, og/ & social/ image endpoints
  lib/                  ← content access layer, OG image renderer, markdown plugins
  scripts/              ← client-side enhancements (copy buttons, palette, filters)
  styles/               ← tokens.css (design tokens), global.css, prose.css
templates/              ← the files the generators fill in
scripts/                ← generator, publish, validation, secret scan, link check
vercel.json             ← Vercel build settings and security headers (CSP, HSTS, …)
tests/                  ← Playwright suite
```

## Documentation

- [CONTENT_GUIDE.md](CONTENT_GUIDE.md) — adding machines, writeups, projects, notes, research and media; Markdown features; publishing rules.
- [DESIGN.md](DESIGN.md) — the design system: palette, type, spacing, components, motion.
- [DEPLOYMENT.md](DEPLOYMENT.md) — GitHub + Vercel setup, rollbacks, custom domain, free-tier limits.
- [SECURITY.md](SECURITY.md) — security model, headers, content-safety rules, remaining limitations.
- [TEST_REPORT.md](TEST_REPORT.md) — what was tested, how, and what was not.

## Principles

- **Nothing fabricated.** Statistics are counted from published content. Skills on the About page link to evidence. Demo content is labelled on every page and never ships to production.
- **Adding content never requires touching components.** New files appear in archives, filters, search, RSS, sitemap, tags, related content, the timeline and statistics automatically.
- **Static and free.** No backend, database, CMS, paid API or tracking.
