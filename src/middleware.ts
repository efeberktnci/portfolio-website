import { defineMiddleware } from 'astro:middleware';

/**
 * Turkish pages are rendered from the same templates as the English ones, so
 * every internal link is written in English form. On /tr/ pages this rewrites
 * <a href="/..."> to <a href="/tr/...">. Untouched: links that already carry a
 * language (hreflang attribute, used by the language switch), files with an
 * extension, and build/asset folders.
 */
const SKIP = /^\/(?:tr(?:\/|$)|_astro\/|og\/|social\/|pagefind\/|cv\/|files\/|fonts\/)/;

function localize(url: string): string {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  const path = url.split(/[?#]/)[0];
  if (SKIP.test(path)) return url;
  const last = path.split('/').pop() ?? '';
  if (last.includes('.')) return url; // rss.xml, favicon.svg, cv.pdf …
  return `/tr${url}`;
}

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  const p = ctx.url.pathname;
  if (!(p === '/tr' || p.startsWith('/tr/'))) return res;
  if (!(res.headers.get('content-type') ?? '').includes('text/html')) return res;
  const html = (await res.text()).replace(/<a\b[^>]*>/g, (tag) =>
    /\shreflang=/.test(tag) ? tag : tag.replace(/(\shref=")([^"]*)"/, (_, a, u) => `${a}${localize(u)}"`),
  );
  return new Response(html, { status: res.status, statusText: res.statusText, headers: res.headers });
});
