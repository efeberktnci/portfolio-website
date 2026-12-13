/**
 * Portrait (1080×1350) share cards for Instagram / LinkedIn posts, same
 * visual system as the OG images. Not linked from the site; download them
 * from /social/<collection>/<id>.png after a build (see CONTENT_GUIDE.md).
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { renderPng } from '../../lib/og';
import { ogEntries, hostOf } from '../../lib/og-entries';

export const getStaticPaths: GetStaticPaths = async () => (await ogEntries()).map((e) => ({ params: { slug: e.slug }, props: { card: e.card } }));

export const GET: APIRoute = async ({ props, site }) => {
  const png = await renderPng({ ...(props.card as any), host: hostOf(site) }, 'portrait');
  return new Response(png as any, { headers: { 'Content-Type': 'image/png' } });
};
