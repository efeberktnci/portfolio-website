// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import { remarkCallouts } from './src/lib/remark-callouts.mjs';
import { rehypeExternalLinks } from './src/lib/rehype-external-links.mjs';
import { rehypeFigures } from './src/lib/rehype-figures.mjs';
import { aetherTheme } from './src/lib/shiki-theme.mjs';

// The public URL comes from the environment so moving from *.pages.dev to a
// custom domain is a one-variable change (Cloudflare Pages → env vars).
const SITE = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'https://example.pages.dev');

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  i18n: {
    locales: ['en', 'tr'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },

  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/og/') && !page.includes('/social/') && !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', tr: 'tr-TR' } },
    }),
  ],

  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid', 'math'] },
    shikiConfig: { theme: aetherTheme, wrap: false },
    // Astro 7 defaults to the native Sätteri pipeline; we keep the unified
    // (remark/rehype) processor because our small content plugins target it.
    // MDX inherits this processor automatically.
    processor: unified({
      remarkPlugins: [remarkCallouts],
      rehypePlugins: [rehypeExternalLinks, rehypeFigures],
    }),
  },

  vite: {
    plugins: [tailwindcss()],
    // Keep every script as an external file so the CSP can be `script-src 'self'`.
    build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 },
  },

});