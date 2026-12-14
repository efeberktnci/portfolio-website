# Test report

**Date:** 2026-12-09 · **Environment:** Windows 11, Node 26.14.0, Astro 7.4.14 · **Tester:** automated checks plus manual review in a Chromium-based browser pane

## Summary

| Area | Result |
|---|---|
| Type check (`astro check`, 69 files) | ✅ 0 errors, 0 warnings (3 unused-variable hints) |
| Content policy (`npm run validate`) | ✅ passed. 21 demo entries correctly flagged as excluded from production |
| Secret scan (`npm run scan:secrets`, 82 files) | ✅ clean |
| Dependency audit (`npm audit`, prod and full) | ✅ 0 vulnerabilities |
| Production build | ✅ 11 pages, 164 files. Demo and draft content absent |
| Demo build (`SHOW_DEMO=true`) | ✅ 43 pages. Pagefind indexed 18 pages |
| Internal links (`npm run links`) | ✅ 0 broken. Production: 512 links across 11 pages. Demo: 2,388 links |
| Responsive sweep: 42 pages × 7 widths | ✅ 294/294 passed |
| Playwright suite (`npm run test:full`, Chromium) | ✅ 188 passed, 0 failed, 90 skipped by design (each test runs only in the desktop or mobile project it targets) |
| Lighthouse / Core Web Vitals | ⚠️ **Not measured** |

## 1. Responsive sweep

Every URL in the demo build's sitemap (42 pages) was loaded at **360, 390, 768, 1024, 1440, 1920 and 2560 px**. Each load checked:

- HTTP 200
- exactly one `<h1>`
- `document.documentElement.scrollWidth <= innerWidth` (no horizontal overflow)

All 294 combinations passed.

## 2. Functional checks (manual, in the browser pane)

| Feature | Check | Result |
|---|---|---|
| Machine archive | Platform, OS, difficulty and status filters, text search, sort, grid/list toggle, state kept in the URL across reload, empty state | ✅ |
| Command palette | Ctrl+K opens it. Arrow keys move, Enter goes, Escape closes and returns focus | ✅ |
| Full-text search | On the built site, "kerberoasting" returned 3 Pagefind results with highlighted excerpts. No CSP violations | ✅ |
| Mobile menu | `<dialog>` opens and closes, Escape works, links navigate | ✅ |
| Writeup features | TOC with scrollspy, heading anchors, copy buttons (terminal blocks copy only the commands), figure zoom/lightbox, callouts, details, Mermaid lazy-render, references, related, prev/next | ✅ |
| Media | Thumbnails only until clicked, no request to YouTube before the click, sandboxed `youtube-nocookie` iframe, no autoplay | ✅ |
| Drafts | Sentinel string `DRAFT-SENTINEL-7f3a` not found anywhere in `dist/` (demo and production builds) | ✅ |
| Active machines | `isVisible()` filters writeups whose machine is `active` or `hidden`, and `validate-content.mjs` rejects them. Checked by code review only: the demo set has no writeup for an active machine (*Tessellate* is in-progress with no writeup) | ⚠️ not exercised |
| Console | No errors on home, writeup, machines or search | ✅ |
| OG images | 1200×630 and 1080×1350 cards checked by eye. Found and fixed a bug where padding overflowed the canvas and clipped the badge, frame and footer | ✅ (after fix) |
| Production empty state | Stats show `00`, and archives show an empty-state message instead of breaking | ✅ |

## 3. Visual refinement passes

**Pass 1 (desktop 1440 and mobile 375):** home, writeup, machines, projects, project detail, notes, note detail and media.

- The hero headline broke mid-word at some widths. Fixed by retuning the display clamp, changing the grid ratio to 1.45fr/1fr, and setting `overflow-wrap: normal` on headings.
- The article title measure was too narrow, and the right column left a large gap. Fixed by widening the title box, moving the aside (TOC and machine panel) to the left and making the machine panel single-column.
- The 404 page had decorative fake-terminal output. Removed it, per the design rules.

**Pass 2 (1440):** journey, about, research, tags and OG images.

- The OG card overflow was fixed (border-box sizing).
- A type error on the Shiki theme in `astro.config.mjs` was fixed by using `settings` as the token-rules key. I confirmed afterwards that token colours still render.

## 4. Accessibility (WCAG 2.2 AA, manual review)

- **Landmarks and labels:** skip link, landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, logical heading order, and `aria-current` on the active nav item.
- **Keyboard:** the palette, lightbox and mobile menu are all usable by keyboard, with focus trapped and restored.
- **Visibility and motion:** visible focus ring on every interactive element. `prefers-reduced-motion` disables reveal and transitions.
- **Colour:** contrast was calculated from the tokens (see DESIGN.md §2). Difficulty and status never rely on colour alone.

Not done: a screen-reader walkthrough (NVDA/VoiceOver) or an automated axe run. Treat AA as a target that has been reviewed, not certified.

## 5. Automated suite, and what is still not run

### Playwright suite: run on 2026-12-09

`npx playwright install chromium`, then `npm run test:full`. That builds with demo content, checks links, then runs both projects (desktop and mobile).

- **First run:** 185 passed, 1 failed. The failure was in the test, not the site: `getByLabel('OS')` also matched "Close menu" and "Close image", because Playwright label matching is a substring match by default. I changed it to `{ exact: true }`.
- **Second run:** **186 passed, 0 failed**, 90 skipped (22.6 s). After adding the writeup-archive test and the interactive hero: **188 passed, 0 failed**. The skips are deliberate `test.skip` guards, so each test runs only in the project it targets. For example, the width matrix and archive filters run on desktop only, and the mobile menu runs on mobile only.

The suite covers:

- every built page (200, one h1, no console errors)
- the overflow matrix on key pages at 360–2560 px
- nav and the active state, the mobile menu
- palette full-text search and its empty state
- machine filters, sort, search, view toggle and URL state
- the copy button
- article features (TOC, callouts, Mermaid, figure zoom)
- media isolation (no third-party requests before a click)
- draft exclusion, skip link and SEO tags

Full-page screenshots for both projects are written to `screenshots/`, which git ignores.

To re-run it:

```powershell
npm run test:full
```

### Lighthouse

Not measured. After deploying, run PageSpeed Insights against the vercel.app URL. Expected strengths: no render-blocking third parties, self-hosted fonts with preload, and almost no JS on most pages.

### Response headers

`astro preview` does not serve `public/_headers`, so the CSP was checked for compatibility (no inline scripts, Pagefind WASM allowed) but not served live. Check it on the first deploy (DEPLOYMENT.md §6).
