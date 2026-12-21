/**
 * Content schemas. Every file in src/content/** is validated against these at
 * build time — a typo in frontmatter fails the build with a readable error
 * instead of silently producing a broken page.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tags = z.array(z.string().trim().toLowerCase()).default([]);
const link = z.object({ title: z.string(), url: z.url() });

/** Flags every content type shares. */
const base = {
  /** Drafts render in `npm run dev` only. Never built, never indexed. */
  draft: z.boolean().default(false),
  /** Demonstration content. Excluded from production unless SHOW_DEMO=true. */
  demo: z.boolean().default(false),
  featured: z.boolean().default(false),
  tags,
};

export const PLATFORMS = ['hackthebox', 'tryhackme', 'portswigger', 'letsdefend', 'vulnhub', 'lab', 'other'] as const;
export const OSES = ['linux', 'windows', 'freebsd', 'other'] as const;
export const DIFFICULTIES = ['very-easy', 'easy', 'medium', 'hard', 'insane'] as const;

const machines = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/*.tr.{md,mdx}'], base: './src/content/machines' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        platform: z.enum(PLATFORMS),
        os: z.enum(OSES),
        difficulty: z.enum(DIFFICULTIES),
        /** Platform-side status. Active machines can never have a public writeup. */
        machineState: z.enum(['active', 'retired', 'starting-point', 'n/a']).default('retired'),
        /** Your progress. */
        status: z.enum(['completed', 'in-progress', 'abandoned']).default('completed'),
        completed: z.coerce.date().optional(),
        userOwned: z.boolean().default(false),
        rootOwned: z.boolean().default(false),
        techniques: z.array(z.string()).default([]),
        tools: z.array(z.string()).default([]),
        officialUrl: z.url().optional(),
        artwork: image().optional(),
        summary: z.string().max(240).optional(),
        ...base,
      })
      .refine((m) => m.status !== 'completed' || m.completed, {
        message: 'Completed machines need a `completed` date.',
        path: ['completed'],
      }),
});

const writeups = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/*.tr.{md,mdx}'], base: './src/content/writeups' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(260),
      machine: reference('machines').optional(),
      /** Only needed when there is no machine (e.g. a PortSwigger lab or a
       *  LetsDefend module). With a machine, these come from the machine. */
      platform: z.enum(PLATFORMS).optional(),
      os: z.enum(OSES).optional(),
      difficulty: z.enum(DIFFICULTIES).optional(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      references: z.array(link).default([]),
      ...base,
    }),
});

export const PROJECT_CATEGORIES = [
  'security-tool',
  'automation',
  'networking',
  'monitoring',
  'web',
  'open-source',
  'experiment',
  'software',
  'governance',
] as const;

const projects = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/*.tr.{md,mdx}'], base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(260),
      category: z.enum(PROJECT_CATEGORIES),
      status: z.enum(['active', 'maintained', 'completed', 'archived', 'experimental']),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      stack: z.array(z.string()).default([]),
      repo: z.url().optional(),
      live: z.url().optional(),
      video: z.url().optional(),
      release: z
        .object({ version: z.string(), date: z.coerce.date().optional(), url: z.url().optional() })
        .optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      screenshots: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      /** Lower numbers sort first on the projects page. */
      order: z.number().default(100),
      ...base,
    }),
});

const notes = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/*.tr.{md,mdx}'], base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(260).optional(),
    /** Defaults to the folder the note lives in (e.g. notes/linux/x.md → linux). */
    category: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    related: z.array(reference('notes')).default([]),
    ...base,
  }),
});

const research = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/*.tr.{md,mdx}'], base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(300),
      kind: z.enum(['vulnerability-research', 'experiment', 'tool-comparison', 'defensive-analysis', 'deep-dive', 'disclosure']),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      references: z.array(link).default([]),
      /** Supporting files placed in /public (e.g. /files/research/x.zip). */
      attachments: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      ...base,
    }),
});

const media = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/*.tr.{md,mdx}'], base: './src/content/media' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(300),
      kind: z.enum(['timelapse', 'completion', 'demo', 'showcase', 'clip']),
      orientation: z.enum(['landscape', 'portrait']).default('landscape'),
      /** "mm:ss" or "h:mm:ss" */
      duration: z.string().regex(/^(\d+:)?\d{1,2}:\d{2}$/).optional(),
      pubDate: z.coerce.date(),
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
      machine: reference('machines').optional(),
      writeup: reference('writeups').optional(),
      /** YouTube video id — embedded via youtube-nocookie, click-to-load only. */
      youtubeId: z.string().regex(/^[\w-]{11}$/).optional(),
      links: z
        .object({ youtube: z.url().optional(), instagram: z.url().optional(), linkedin: z.url().optional() })
        .default({}),
      ...base,
    }),
});

const journey = defineCollection({
  loader: glob({ pattern: ['**/*.{md,yaml,yml}', '!**/*.tr.{md,yaml,yml}'], base: './src/content/journey' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['course', 'machine', 'certification', 'project', 'research', 'education', 'milestone']),
    description: z.string().optional(),
    url: z.string().optional(),
    draft: z.boolean().default(false),
    demo: z.boolean().default(false),
  }),
});

const certifications = defineCollection({
  loader: glob({ pattern: ['**/*.{md,yaml,yml}', '!**/*.tr.{md,yaml,yml}'], base: './src/content/certifications' }),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    status: z.enum(['earned', 'in-progress', 'planned']),
    date: z.coerce.date().optional(),
    credentialUrl: z.url().optional(),
    draft: z.boolean().default(false),
    demo: z.boolean().default(false),
  }),
});

/* ── Turkish translations ──────────────────────────────────────────────────
 * A translation sits next to its original as <name>.tr.md (or .tr.yaml) and
 * carries only the fields that are prose. Everything else (dates, tags,
 * status, links, images) always comes from the original. Same folder means
 * relative image paths in the body keep working.
 */
const trId = ({ entry }: { entry: string }) => entry.replace(/\.tr\.(md|mdx|ya?ml)$/, '').toLowerCase();
const tr = (dir: string, shape: z.ZodRawShape, ext = '{md,mdx}') =>
  defineCollection({
    loader: glob({ pattern: `**/*.tr.${ext}`, base: `./src/content/${dir}`, generateId: trId }),
    schema: z.object(shape),
  });
const opt = z.string().optional();

const machinesTr = tr('machines', { summary: opt, techniques: z.array(z.string()).optional() });
const writeupsTr = tr('writeups', { title: opt, description: opt, coverAlt: opt });
const projectsTr = tr('projects', {
  title: opt,
  description: opt,
  coverAlt: opt,
  screenshots: z.array(z.object({ alt: opt, caption: opt })).optional(),
});
const notesTr = tr('notes', { title: opt, description: opt });
const researchTr = tr('research', {
  title: opt,
  description: opt,
  coverAlt: opt,
  attachments: z.array(z.object({ label: z.string() })).optional(),
});
const journeyTr = tr('journey', { title: opt, description: opt }, '{md,yaml,yml}');
const certificationsTr = tr('certifications', { name: opt }, '{md,yaml,yml}');

export const collections = {
  machines,
  writeups,
  projects,
  notes,
  research,
  media,
  journey,
  certifications,
  machinesTr,
  writeupsTr,
  projectsTr,
  notesTr,
  researchTr,
  journeyTr,
  certificationsTr,
};
