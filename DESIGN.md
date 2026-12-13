# Design system

The site should read like a well-kept research journal that happens to be about offensive security. It should not look like a hacker-movie prop. Every decision below serves three goals: **legibility for long technical reading**, **evidence over decoration**, and **one quiet signature** (violet) so the work stands out instead of the chrome.

All raw values live in [`src/styles/tokens.css`](src/styles/tokens.css). Components only reference variables.

## 1. Principles

1. **Content is the hero.** The chrome uses hairlines and type only. There are no gradients on text and no glass panels stacked on glass panels.
2. **Accent is a signal, not a paint.** Violet `#A78BFA` marks focus, active state, index numbers, links on hover and one radial wash per hero. If more than ~5% of a screen is violet, something is wrong.
3. **Honest data.** Stats are counted from content at build time. If a value is zero, the site shows `00`. There are no skill bars, percentages or fake terminals.
4. **Editorial rhythm.** Section heads carry a mono index (`01`, `02`…) that follows the nav order. Archives are grouped by year. Article layouts use a reading measure of 68ch.
5. **Motion is earned.** Motion is limited to small reveal-on-scroll, cross-document view transitions and hover nudges. All of it is disabled under `prefers-reduced-motion`.

## 2. Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#08080B` | Page background (never pure black) |
| `--bg-2` / `--surface` / `--surface-2` / `--surface-3` | `#0D0D12` → `#1B1B25` | Raised layers, code frames, cards |
| `--line-soft` / `--line` / `--line-strong` | `#1A1A22` / `#24242E` / `#34343F` | Hairlines, dividers, borders |
| `--text` | `#F4F4F5` | Primary text |
| `--text-2` | `#B4B4BD` | Body secondary, descriptions |
| `--text-3` | `#85858F` | Metadata only (4.9:1 on `--bg`) |
| `--accent` / `--accent-strong` / `--accent-deep` | `#A78BFA` / `#C4B5FD` / `#7C3AED` | Signature, hover, pressed |
| `--ok` `--warn` `--danger` `--info` | mint / amber / red / sky | Callouts and status |
| `--d-easy … --d-insane` | mint → amber → rose → orchid | Difficulty meters |

**Contrast:** `--text` on `--bg` is about 18:1, `--text-2` about 10:1 and `--accent` about 7.6:1. Meaning never depends on colour alone. Difficulty always pairs bars with a text label, and status always pairs a dot with a word.

## 3. Typography

| Family | Role |
|---|---|
| **Space Grotesk** (variable) | Display and headings. Tight tracking (`-0.035em` display, `-0.02em` headings) |
| **Inter** (variable) | Body and UI. 1.7 line-height for prose |
| **JetBrains Mono** (variable) | Code, metadata, index numbers, tags. Caps labels tracked `0.14em` |

All fonts are self-hosted through `@fontsource-variable`, so the site makes no requests to Google Fonts. The scale is fluid with `clamp()`: `--fs-display` runs from 2.2rem to 5.25rem, and the steps below it go from `--fs-3xl` down to `--fs-2xs`. Headings use `overflow-wrap: normal` and `text-wrap: balance`, so words never split mid-word.

## 4. Space and layout

- **Spacing:** a 4px base, `--s-1` (0.25rem) through `--s-10` (8rem). Vertical rhythm between sections uses `--section` (fluid 4.5–9rem).
- **Containers:** the main container is 1320px wide plus a fluid gutter, and the prose measure is 68ch. The article grid puts a 270px sticky aside (TOC and machine panel) on the left at ≥1180px. Below that the aside stacks above the body.
- **Breakpoints:** content-led, at roughly 640 / 860 / 1080 / 1180px. Layouts are checked at 360, 390, 768, 1024, 1440, 1920 and 2560px (ultrawide), with zero horizontal overflow at every width (see TEST_REPORT.md).

## 5. Signature elements

| Element | File | Notes |
|---|---|---|
| Wordmark | `components/Wordmark.astro` | Viewfinder mark (two corner brackets and a violet square) plus the alias and a violet period |
| Kill chain | `components/KillChain.astro` + `scripts/kill-chain.ts` | Interactive hero: particles assemble the alias, then the stages of an intrusion — RECON, EXPLOIT (violet, attacker), DETECT, DEFEND (mint, defender) — ending on the viewfinder mark. The pointer scatters particles within a small radius; click or the stage buttons advance. Autoplays when idle; under reduced motion there is no autoplay or fly-in |
| Sigil | `components/Sigil.astro` | Procedural per-machine artwork, seeded with an FNV hash of the slug and mulberry32, so it is stable across builds and needs no image assets |
| Difficulty | `components/Difficulty.astro` | Four bars plus a label, coloured by level |
| Section index | `components/SectionHead.astro`, `PageHead.astro` | Mono index number, rule and title |
| Code frame | `scripts/site.ts` + `prose.css` | Language or filename tab, copy button, terminal variant with prompt styling. Copy only takes the commands, never the output |
| Callouts | `lib/remark-callouts.mjs` | `> [!NOTE]`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`, `DEFENSE`, rendered with an icon and a tinted border |
| OG cards | `lib/og.ts` | Same frame, mark and type at 1200×630 and 1080×1350, rendered at build time |

## 6. Components

- **Layouts:** `BaseLayout` (SEO, shell) and `ArticleLayout` (writeups, notes, research, projects).
- **Navigation:** `Header` (sticky, with a `<dialog>` mobile menu), `Footer` and `CommandPalette` (Ctrl/⌘ K, an ARIA combobox and listbox, backed by Pagefind).
- **Lists:** `MachineTable`, `MachineCard`, `EntryList`, `YearArchive`, `MediaCard`.
- **Article parts:** `Toc` (scrollspy), `ShareBar`, `MachinePanel`, `NotesNav`, `DemoNotice`.

## 7. Interaction and accessibility

- **Focus:** a 2px violet outline with a 3px offset on every focusable element. Nothing removes focus styles. A skip link is the first tab stop.
- **Pointer targets:** at least 40px on touch layouts.
- **Palette and lightbox:** both trap focus, close on Escape and return focus to the trigger.
- **Media:** click-to-load YouTube (privacy-enhanced domain, sandboxed iframe) with no autoplay. Mermaid loads only when a diagram scrolls into view.
- **Motion:** every animation sits behind `@media (prefers-reduced-motion: no-preference)`.

## 8. Things this design deliberately avoids

- **Effects:** matrix rain, glitch text, CRT scanlines, fake typing terminals and neon glow.
- **Fake metrics:** skill percentage bars, fake "achievements", and stat counters that animate up to invented numbers.
- **Surfaces:** stacked glassmorphism, and heavy gradients across body surfaces.

## 9. Extending

1. Add a token to `tokens.css` first. Never hard-code a colour in a component.
2. New page: use `BaseLayout` with `PageHead index="NN"`, following the nav order.
3. New content type: add a schema in `content.config.ts`, a helper in `lib/content.ts`, a template in `templates/` and a generator in `scripts/new.mjs`.
