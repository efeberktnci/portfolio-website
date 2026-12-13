# Deployment: Cloudflare Pages (Free)

Total cost: **$0**. You don't need a credit card, paid plan or custom domain. The site is fully static, so there are no Functions, KV or databases.

> Free-tier limits (checked against Cloudflare's docs on 2026-11-28; re-check before relying on them):
> - 500 builds/month, 1 concurrent build, 20-minute build timeout
> - 20,000 files per deployment, 25 MiB per file
> - 100 custom domains per project
> - 100 `_headers` rules
> - 2,000 static and 100 dynamic redirects
> - Static requests and bandwidth are unmetered
>
> This site builds in well under a minute and produces a few hundred files.

---

## 1. Prepare the repository (local)

```powershell
cd E:\CYBERSITE
npm install
npm run check        # types + content validation + secret scan
npm run build        # production build (no demo / drafts)
npm run links        # offline broken-link check of dist/
```

First, fill in `src/site.config.ts`: your name or alias, links and `currentFocus`. Nothing in the site invents identity details. Placeholders stay visible until you replace them.

## 2. Create a GitHub repository

Create an **empty private or public** repository on GitHub. Do not add a README there, because one already exists here. Then:

```powershell
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

`npm run publish` does this for you later: it validates, scans, builds, shows `git status`, and asks before it commits and pushes.

## 3. Connect Cloudflare Pages

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorise the Cloudflare GitHub app for **this repository only**.
3. Choose the repository. The production branch is `main`.

## 4. Build settings

| Setting | Value |
|---|---|
| Framework preset | Astro (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(empty)* |

## 5. Environment variables (Settings → Variables)

| Name | Value | Notes |
|---|---|---|
| `NODE_VERSION` | `24` | Matches `.node-version`. Astro 7 needs Node ≥ 22.12 |
| `SITE_URL` | `https://<project>.pages.dev` | Used for canonical URLs, sitemap, RSS and OG. Change it if you add a domain (step 9) |
| `SHOW_DEMO` | *(unset)* | Never set this in production. Demo content would be published |

None of these values are secret.

## 6. First deploy and verify

Click **Save and Deploy**. When it finishes, open `https://<project>.pages.dev` and check:

- [ ] Home, Machines, Writeups and the other nav pages load. Empty states show where you have no content yet.
- [ ] Ctrl/⌘ K finds a page by text. That confirms Pagefind deployed.
- [ ] Response headers include the CSP. In DevTools, open Network, pick the document, and check Headers.
- [ ] `/sitemap-index.xml`, `/rss.xml` and `/robots.txt` resolve and use your `SITE_URL`.
- [ ] You can also check headers with securityheaders.com and the CSP with the CSP Evaluator.

## 7. Preview deployments

Every non-`main` branch and pull request gets a URL like `https://<hash>.<project>.pages.dev`.

- `public/_headers` sends `X-Robots-Tag: noindex` on these hosts, so previews are never indexed.
- To preview demo content on a branch, set `SHOW_DEMO=true` as a **Preview-only** variable.
- Optional: restrict previews with Cloudflare Access ("Enable access policy" on the Pages project). Check whether your account's Zero Trust free allowance covers it before enabling. Cost was **not verified** here.

## 8. Rollback

Rolling back is instant and costs no build:

1. Open **Pages → your project → Deployments**.
2. Find the last good deployment, open the **⋯** menu and choose **Rollback to this deployment**.

Production switches immediately. Cloudflare keeps previous deployments, so roll back within its retention window (30 days on Free when checked).

To fix it in Git as well, run `git revert <bad-commit>` and then `git push`, so the next build matches what is live.

## 9. Custom domain (optional, only if you already own one)

1. Go to **Pages project → Custom domains → Set up a domain**. If DNS is already on Cloudflare, it creates the CNAME. Otherwise, add the CNAME at your DNS host as shown.
2. Set `SITE_URL=https://your.domain` and redeploy.
3. Stop the pages.dev address from competing in search results. Add this to the top of `public/_headers`:

   ```
   https://<project>.pages.dev/*
     X-Robots-Tag: noindex
   ```

   Alternatively, add a Bulk Redirect from pages.dev to the domain.
4. Once you are sure HTTPS works on the domain, consider adding `preload` to HSTS. Preloading is hard to undo.

You don't have to buy a domain. The pages.dev address is a complete, permanent home.

## 10. Free-tier monitoring and upkeep

- **Analytics:** Cloudflare Web Analytics is free, cookie-less and has no consent banner. Under **Analytics → Web Analytics → Add site**, copy the token into `features.cfAnalyticsToken` in `src/site.config.ts`. The CSP already allows its script and beacon hosts.
- **Build quota:** check **Pages → Deployments** for builds this month. At 500/month, batching commits is more than enough. Skip a build with `[CI Skip]` in the commit message.
- **Uptime:** the Free plan has no built-in uptime alerts. A free external monitor (any HTTP-check service's free tier) pointed at `/` covers it.
- **Dependencies:** run `npm run audit` and `npm outdated` monthly. Upgrade, then run `npm run check && npm run build && npm run links` before pushing.
- **Notifications:** Cloudflare can email you on failed builds. Enable that under **Account → Notifications → Pages**.

---

### Troubleshooting

| Symptom | Fix |
|---|---|
| Build fails with "Node version" | Set `NODE_VERSION=24` |
| Canonical or OG URLs show `example.pages.dev` | Set `SITE_URL` and redeploy |
| Search shows "unavailable" | The build command must be `npm run build`, which runs Pagefind. Plain `astro build` skips it |
| Analytics script is blocked | The token must be set. Check that the CSP still lists `static.cloudflareinsights.com` |
| A YouTube embed doesn't load | The video must allow embedding. The CSP allows `youtube-nocookie.com` frames and `i.ytimg.com` thumbnails only |
