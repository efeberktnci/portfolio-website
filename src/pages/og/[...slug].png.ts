import type { APIRoute, GetStaticPaths } from 'astro';
import { renderPng } from '../../lib/og';
import { ogEntries, hostOf } from '../../lib/og-entries';

export const getStaticPaths: GetStaticPaths = async () => (await ogEntries()).map((e) => ({ params: { slug: e.slug }, props: { card: e.card } }));

export const GET: APIRoute = async ({ props, site }) => {
  const png = await renderPng({ ...(props.card as any), host: hostOf(site) }, 'og');
  return new Response(png as any, { headers: { 'Content-Type': 'image/png' } });
};
