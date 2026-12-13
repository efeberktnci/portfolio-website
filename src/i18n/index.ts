/**
 * Two languages: English at /..., Turkish at /tr/...
 *
 * Copy lives next to where it is used as an (English, Turkish) pair:
 *   const t = pick(Astro.currentLocale);  t('Machines', 'Makineler')
 * Internal links are written in English form (/machines/x/) everywhere;
 * src/middleware.ts rewrites them to /tr/... on Turkish pages.
 */
export const LANGS = ['en', 'tr'] as const;
export type Lang = (typeof LANGS)[number];

export const asLang = (l?: string | null): Lang => (l === 'tr' ? 'tr' : 'en');

/** Returns a chooser: t(english, turkish) → the string for this page's language. */
export const pick =
  (l?: string | null) =>
  <T>(en: T, tr: T): T =>
    asLang(l) === 'tr' ? tr : en;

export const HTML_LANG: Record<Lang, string> = { en: 'en', tr: 'tr' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', tr: 'tr_TR' };
export const DATE_LOCALE: Record<Lang, string> = { en: 'en-GB', tr: 'tr-TR' };

/** Path without a /tr prefix. */
export function basePath(pathname: string): string {
  if (pathname === '/tr' || pathname === '/tr/') return '/';
  return pathname.startsWith('/tr/') ? pathname.slice(3) : pathname;
}

/** The same page in the given language. */
export function pathFor(pathname: string, lang: Lang): string {
  const p = basePath(pathname);
  return lang === 'tr' ? (p === '/' ? '/tr/' : `/tr${p}`) : p;
}
