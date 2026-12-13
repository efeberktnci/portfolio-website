/** Enumerates every page that gets a generated social image. */
import { getMachines, getWriteups, getProjects, getResearch, getNotes, label, DIFFICULTY_LEVEL, categoryLabel, noteCategory, fmtDate, readingTime } from './content';
import { identity, site } from '../site.config';
import type { OgInput } from './og';

export async function ogEntries(): Promise<{ slug: string; card: Omit<OgInput, 'host'> }[]> {
  const [machines, writeups, projects, research, notes] = await Promise.all([getMachines(), getWriteups(), getProjects(), getResearch(), getNotes()]);
  const mById = new Map(machines.map((m) => [m.id, m]));
  return [
    { slug: 'default', card: { kind: 'Security archive', title: identity.statement, subtitle: identity.role } },
    ...machines.map((m) => ({
      slug: `machines/${m.id}`,
      card: {
        kind: 'Machine',
        title: m.data.name,
        subtitle: m.data.summary,
        level: DIFFICULTY_LEVEL[m.data.difficulty],
        meta: [label(m.data.difficulty), label(m.data.os), label(m.data.platform)],
      },
    })),
    ...writeups.map((w) => {
      const m = w.data.machine ? mById.get(w.data.machine.id) : undefined;
      return {
        slug: `writeups/${w.id}`,
        card: {
          kind: 'Writeup',
          title: w.data.title,
          subtitle: w.data.description,
          level: m ? DIFFICULTY_LEVEL[m.data.difficulty] : undefined,
          meta: m ? [label(m.data.difficulty), label(m.data.os), `${readingTime(w.body)} min read`] : [fmtDate(w.data.pubDate), `${readingTime(w.body)} min read`],
        },
      };
    }),
    ...projects.map((p) => ({
      slug: `projects/${p.id}`,
      card: { kind: 'Project', title: p.data.title, subtitle: p.data.description, meta: [label(p.data.category), ...p.data.stack.slice(0, 2)] },
    })),
    ...research.map((r) => ({
      slug: `research/${r.id}`,
      card: { kind: 'Research', title: r.data.title, subtitle: r.data.description, meta: [label(r.data.kind), fmtDate(r.data.pubDate)] },
    })),
    ...notes.map((n) => ({
      slug: `notes/${n.id}`,
      card: { kind: 'Note', title: n.data.title, subtitle: n.data.description, meta: [categoryLabel(noteCategory(n))] },
    })),
  ];
}

export const hostOf = (s?: URL) => (s ?? new URL(site.url)).host;
