import type { ImageMetadata } from 'astro';

/**
 * Machine logos live in src/assets/machines/<machine-id>.(png|jpg|jpeg|webp).
 * Dropping a file there is enough — no frontmatter change needed.
 */
const files = import.meta.glob<ImageMetadata>('../assets/machines/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const byId = new Map<string, ImageMetadata>(
  Object.entries(files).map(([path, img]) => [path.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase(), img]),
);

export const machineLogo = (id: string): ImageMetadata | undefined => byId.get(id.toLowerCase());
