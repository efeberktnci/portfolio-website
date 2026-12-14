# Deployment

The site is a static Astro build hosted on **Vercel** (free Hobby plan):
**https://efeberktnci.vercel.app**

## How it deploys

- Every push to `main` on GitHub triggers a production build on Vercel.
- Vercel reads its settings from [`vercel.json`](vercel.json): build command
  `npm run build`, output folder `dist`, and the security headers (CSP, HSTS, …).
- The public URL comes from `SITE_URL` if set, otherwise from Vercel's
  production domain (`VERCEL_PROJECT_PRODUCTION_URL`).

## First-time setup

1. Sign in at vercel.com with GitHub.
2. Install the Vercel GitHub app on the `portfolio-website` repository.
3. Import the repository as a project. No settings need changing.

From the command line the same is:

```powershell
npx vercel@latest login
npx vercel@latest link
npx vercel@latest git connect
```

## Manual deploy and rollback

```powershell
npx vercel@latest deploy --prod
```

To roll back, open the project on vercel.com → **Deployments**, pick an earlier
deployment and choose **Promote to Production**.

## Custom domain

Project → **Settings → Domains** → add the domain, then set `SITE_URL` to it
(Settings → Environment Variables) and redeploy.

## Free-tier limits (Hobby)

Personal, non-commercial use. About 100 deployments a day and 100 GB of
traffic a month, far more than this site needs.

## Files that never deploy

[`.vercelignore`](.vercelignore) keeps local-only files out of uploads:
prototypes, `.env*` files and the `.vercel/` link folder.
