import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { identity, site as siteCfg } from '../site.config';
import { getWriteups, getResearch, getProjects, getNotes, href, label } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const [writeups, research, projects, notes] = await Promise.all([getWriteups(), getResearch(), getProjects(), getNotes()]);
  const items = [
    ...writeups.map((e) => ({ title: e.data.title, description: e.data.description, pubDate: e.data.pubDate, link: href.writeup(e.id), categories: ['Writeup', ...e.data.tags] })),
    ...research.map((e) => ({ title: e.data.title, description: e.data.description, pubDate: e.data.pubDate, link: href.research(e.id), categories: [label(e.data.kind), ...e.data.tags] })),
    ...projects.map((e) => ({ title: e.data.title, description: e.data.description, pubDate: e.data.pubDate, link: href.project(e.id), categories: ['Project', ...e.data.tags] })),
    ...notes.map((e) => ({ title: e.data.title, description: e.data.description ?? '', pubDate: e.data.pubDate, link: href.note(e.id), categories: ['Note', ...e.data.tags] })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${identity.alias} — ${identity.role}`,
    description: siteCfg.description,
    site: site!,
    items,
    customData: `<language>${siteCfg.lang}</language>`,
  });
};
