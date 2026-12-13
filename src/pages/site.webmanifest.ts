import type { APIRoute } from 'astro';
import { identity } from '../site.config';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: `${identity.alias} — ${identity.role}`,
      short_name: identity.alias,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: '#08080b',
      background_color: '#08080b',
      display: 'browser',
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
