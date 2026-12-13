# Security

This is a static site with no server code, no forms that post anywhere, no cookies and no third-party scripts unless you enable analytics. Its risks are mainly about **what gets published**, not about the server being attacked. The controls below cover both.

## Reporting

If you find a security issue with this site, contact the owner through a link on the About page. Contact details are set in `src/site.config.ts`.

## 1. Publication safety (the main risk)

| Control | Where | What it does |
|---|---|---|
| Active-machine guard | `lib/content.ts` (`isVisible`), `scripts/validate-content.mjs` | A writeup whose machine is `active` or `hidden` is never built. Validation also fails on it |
| Flag detection | `validate-content.mjs` | Fails on HTB/THM-style flags (`HTB{…}`, 32-hex `user.txt` and `root.txt` values) |
| Credential and key detection | `validate-content.mjs`, `scan-secrets.mjs` | Private keys, AWS/GitHub/Slack/Stripe/Google/OpenAI/Anthropic tokens, JWTs, `password=`-style assignments, and committed `.env`, `.pem`, `.key`, `.kdbx` or `.ovpn` files |
| Drafts | `draft: true` | Never built in production and never indexed by Pagefind. `tests/site.spec.ts` checks this with a sentinel |
| Demo content | `demo: true` | Excluded unless `SHOW_DEMO=true`. It is also labelled on the page |
| Defensive section | `validate-content.mjs` | Warns when a writeup has no detection or mitigation section |
| `.gitignore` | repo root | `.env*`, keys, `loot/`, `flags/`, `private/`, test output |
| Publish gate | `npm run publish` | Validate → secret scan → build → link check → show `git status` → **ask for confirmation** → commit and push |

Mark a known-safe line with `secret-scan:ignore`, for example a redacted example in a writeup. Use it sparingly.

**Your responsibilities:** follow each platform's rules. HTB only allows writeups for retired machines. Redact real IPs, hostnames and usernames from client or work environments. Never publish findings from systems you weren't authorised to test.

## 2. HTTP headers (`public/_headers`)

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https://i.ytimg.com;
  font-src 'self';
  connect-src 'self' https://cloudflareinsights.com;
  frame-src https://www.youtube-nocookie.com;
  media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';
  frame-ancestors 'none'; manifest-src 'self'; worker-src 'self';
  upgrade-insecure-requests
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), … interest-cohort=(), browsing-topics=()
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-site
```

### Why each exception exists

| Directive | Reason |
|---|---|
| `script-src 'self'`, with **no** `'unsafe-inline'` | All site JS is bundled to external files (`vite.build.assetsInlineLimit: 0`). The only inline script is the analytics loader, which is omitted when no token is set |
| `'wasm-unsafe-eval'` | Pagefind search runs a WebAssembly module. This permits WASM compilation only. JS `eval` stays blocked |
| `static.cloudflareinsights.com` / `cloudflareinsights.com` | Optional cookie-less Cloudflare Web Analytics. Remove both if you never enable it |
| `style-src 'unsafe-inline'` | Shiki writes token colours as inline `style` attributes, and the Sigil and difficulty components set per-item custom properties. Style injection is far lower risk than script injection, and no user input reaches the page |
| `img-src i.ytimg.com`, `frame-src youtube-nocookie.com` | Media thumbnails and click-to-load embeds. Nothing is requested until the visitor clicks. The iframe is sandboxed (`allow-scripts allow-same-origin allow-presentation allow-popups`) |
| `frame-ancestors 'none'` with `X-Frame-Options: DENY` | Clickjacking protection, in both modern and legacy form |

HSTS deliberately leaves out `preload`. Add it only after a custom domain has been stable on HTTPS (see DEPLOYMENT.md §9).

## 3. Privacy

- No cookies and no localStorage tracking. The view mode and filters live in the URL.
- Fonts, icons, search and OG images are all self-hosted or generated at build time, so the site makes no Google Fonts or CDN requests.
- YouTube only loads after a click, through the privacy-enhanced `youtube-nocookie.com` domain.
- External links get `rel="noopener noreferrer"` and an external marker.

## 4. Supply chain

- `package-lock.json` is committed, and Cloudflare installs from it.
- `npm run audit` (`--omit=dev --audit-level=high`). Last run on 2026-12-09: **0 vulnerabilities** (production and full tree).
- Dependencies are limited to Astro and its official integrations, Pagefind, Satori/resvg (OG images), Shiki, Mermaid (lazy), Lucide and Tailwind.
- Mermaid is the largest dependency. It only loads on pages that contain a diagram, and only when the diagram scrolls into view.

## 5. Known limitations

- **CSP for styles** allows `'unsafe-inline'` (see above). Removing it would mean replacing Shiki's inline colours with class-based CSS variables.
- **Cloudflare Access** for previews is documented but was not configured or cost-verified.
- **Secret scanning** is pattern-based. It catches common token formats, not every secret. Treat it as a safety net, not a guarantee.
- **The `_headers` file** only applies on Cloudflare Pages. `astro preview` locally does not send these headers.
- **Validation and scanning** only run when you run them (`npm run check`, `npm run publish`). No CI workflow is configured, because that would need GitHub Actions minutes and your choice.
