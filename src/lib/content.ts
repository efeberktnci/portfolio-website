/**
 * Content access layer. Pages never call getCollection() directly — they go
 * through these helpers so draft/demo filtering, sorting, URLs and derived
 * data (reading time, related entries, stats) behave identically everywhere.
 */
import { getCollection, render, type CollectionEntry, type CollectionKey } from 'astro:content';
import { asLang, DATE_LOCALE, type Lang } from '../i18n';

const DEV = import.meta.env.DEV;
/** Demo content: visible in dev; in builds only with SHOW_DEMO=true. */
export const SHOW_DEMO = DEV || process.env.SHOW_DEMO === 'true';

type Flags = { draft?: boolean; demo?: boolean };

export function isVisible(data: Flags): boolean {
  if (data.draft && !DEV) return false;
  if (data.demo && !SHOW_DEMO) return false;
  return true;
}

export type Machine = CollectionEntry<'machines'>;
export type Writeup = CollectionEntry<'writeups'>;
export type Project = CollectionEntry<'projects'>;
export type Note = CollectionEntry<'notes'>;
export type Research = CollectionEntry<'research'>;
export type Media = CollectionEntry<'media'>;
export type Journey = CollectionEntry<'journey'>;
export type Cert = CollectionEntry<'certifications'>;

async function visible<C extends CollectionKey>(name: C) {
  return getCollection(name, ({ data }) => isVisible(data as Flags));
}

const time = (d?: Date) => (d ? d.valueOf() : 0);

/* ── Localization ─────────────────────────────────────────────────────── */

type Base = 'machines' | 'writeups' | 'projects' | 'notes' | 'research' | 'journey' | 'certifications';
const TR_COLLECTION = {
  machines: 'machinesTr',
  writeups: 'writeupsTr',
  projects: 'projectsTr',
  notes: 'notesTr',
  research: 'researchTr',
  journey: 'journeyTr',
  certifications: 'certificationsTr',
} as const satisfies Record<Base, CollectionKey>;

const trCache = new Map<Base, Promise<Map<string, CollectionEntry<CollectionKey>>>>();
function trEntries(name: Base) {
  if (!trCache.has(name))
    trCache.set(
      name,
      getCollection(TR_COLLECTION[name]).then((list) => new Map(list.map((e) => [e.id, e as CollectionEntry<CollectionKey>]))),
    );
  return trCache.get(name)!;
}

/** Overlays defined translated fields; arrays of objects merge item by item. */
function overlay(data: Record<string, unknown>, extra: Record<string, unknown>) {
  const out: Record<string, unknown> = { ...data };
  for (const [k, v] of Object.entries(extra)) {
    if (v === undefined || v === null) continue;
    const orig = data[k];
    if (Array.isArray(v) && Array.isArray(orig) && v.some((x) => x && typeof x === 'object')) {
      out[k] = orig.map((o, i) =>
        v[i] && typeof o === 'object' ? { ...o, ...Object.fromEntries(Object.entries(v[i]).filter(([, x]) => x != null)) } : o,
      );
    } else out[k] = v;
  }
  return out;
}

/** Points a localized entry at the translation whose body it renders. */
const SOURCE = Symbol('source');

/** Returns the entries with Turkish prose laid over them when lang is 'tr'. */
async function localize<E extends { id: string; data: object }>(name: Base, list: E[], lang?: Lang): Promise<E[]> {
  if (asLang(lang) !== 'tr') return list;
  const map = await trEntries(name);
  return list.map((e) => {
    const t = map.get(e.id);
    if (!t) return e;
    return Object.assign({}, e, {
      data: overlay(e.data as Record<string, unknown>, t.data as Record<string, unknown>),
      body: (t as { body?: string }).body,
      [SOURCE]: t,
    }) as E;
  });
}

/** Renders the translated body when there is one, the original otherwise. */
export function renderEntry(entry: { id: string }) {
  const src = (entry as Record<symbol, unknown>)[SOURCE] ?? entry;
  return render(src as CollectionEntry<CollectionKey>);
}

/** True when this entry is shown with a Turkish translation. */
export const isTranslated = (entry: object) => SOURCE in entry;

export async function getMachines(lang?: Lang) {
  const all = await localize('machines', await visible('machines'), lang);
  return all.sort((a, b) => time(b.data.completed) - time(a.data.completed));
}
export async function getWriteups(lang?: Lang) {
  const all = await localize('writeups', await visible('writeups'), lang);
  const machines = await getMachines();
  const ids = new Set(machines.map((m) => m.id));
  const active = new Set(machines.filter((m) => m.data.machineState === 'active').map((m) => m.id));
  // Hard rule: a writeup for an active machine is never published, and a
  // writeup whose machine is hidden (draft/demo) is hidden with it.
  return all
    .filter((w) => !w.data.machine || (ids.has(w.data.machine.id) && !active.has(w.data.machine.id)))
    .sort((a, b) => time(b.data.pubDate) - time(a.data.pubDate));
}
export async function getProjects(lang?: Lang) {
  const all = await localize('projects', await visible('projects'), lang);
  return all.sort((a, b) => a.data.order - b.data.order || time(b.data.pubDate) - time(a.data.pubDate));
}
export async function getNotes(lang?: Lang) {
  const all = await localize('notes', await visible('notes'), lang);
  return all.sort((a, b) => a.data.title.localeCompare(b.data.title, asLang(lang)));
}
export async function getResearch(lang?: Lang) {
  const all = await localize('research', await visible('research'), lang);
  return all.sort((a, b) => time(b.data.pubDate) - time(a.data.pubDate));
}
export async function getMedia() {
  const all = await visible('media');
  return all.sort((a, b) => time(b.data.pubDate) - time(a.data.pubDate));
}
export async function getJourney(lang?: Lang) {
  const all = await localize('journey', await visible('journey'), lang);
  return all.sort((a, b) => time(b.data.date) - time(a.data.date));
}
export async function getCerts(lang?: Lang) {
  const all = await localize('certifications', await visible('certifications'), lang);
  return all.sort((a, b) => time(b.data.date) - time(a.data.date));
}

/* ── URLs ─────────────────────────────────────────────────────────────── */

export const href = {
  machine: (id: string) => `/machines/${id}/`,
  writeup: (id: string) => `/writeups/${id}/`,
  project: (id: string) => `/projects/${id}/`,
  note: (id: string) => `/notes/${id}/`,
  research: (id: string) => `/research/${id}/`,
  tag: (t: string) => `/tags/${encodeURIComponent(t)}/`,
};

/** Canonical URL for a writeup: machine-linked writeups live on the machine page. */
export const writeupUrl = (w: Writeup) => (w.data.machine ? href.machine(w.data.machine.id) : href.writeup(w.id));

/* ── Derived data ─────────────────────────────────────────────────────── */

/** ~230 wpm for prose; code blocks count at a third of the weight. */
export function readingTime(body = ''): number {
  const code = (body.match(/```[\s\S]*?```/g) ?? []).join(' ');
  const prose = body.replace(/```[\s\S]*?```/g, ' ');
  const words = (s: string) => (s.match(/[\p{L}\p{N}'’-]+/gu) ?? []).length;
  return Math.max(1, Math.round(words(prose) / 230 + words(code) / 690));
}

export function noteCategory(note: Note): string {
  if (note.data.category) return note.data.category;
  const parts = note.id.split('/');
  return parts.length > 1 ? parts[0] : 'general';
}

/** Ranks entries by shared tags (ties → newest). */
export function related<T extends { id: string; data: { tags: string[] } }>(current: T, pool: T[], limit = 3): T[] {
  const mine = new Set(current.data.tags);
  return pool
    .filter((e) => e.id !== current.id)
    .map((e) => ({ e, score: e.data.tags.filter((t) => mine.has(t)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.e);
}

export function prevNext<T extends { id: string }>(list: T[], id: string) {
  const i = list.findIndex((e) => e.id === id);
  // list is newest-first: "previous" = older, "next" = newer.
  return { prev: list[i + 1], next: i > 0 ? list[i - 1] : undefined };
}

/* ── Formatting & labels ──────────────────────────────────────────────── */

export function fmtDate(d?: Date, style: 'long' | 'short' | 'month' = 'long', lang?: Lang): string {
  if (!d) return '—';
  const opts: Intl.DateTimeFormatOptions =
    style === 'long'
      ? { year: 'numeric', month: 'short', day: '2-digit' }
      : style === 'month'
        ? { year: 'numeric', month: 'short' }
        : { year: '2-digit', month: '2-digit', day: '2-digit' };
  return new Intl.DateTimeFormat(DATE_LOCALE[asLang(lang)], { ...opts, timeZone: 'UTC' }).format(d);
}
export const isoDate = (d?: Date) => (d ? d.toISOString().slice(0, 10) : '');

export const LABELS: Record<string, string> = {
  hackthebox: 'Hack The Box',
  tryhackme: 'TryHackMe',
  portswigger: 'PortSwigger',
  letsdefend: 'LetsDefend',
  vulnhub: 'VulnHub',
  lab: 'Home lab',
  'starting-point': 'Starting Point',
  other: 'Other',
  linux: 'Linux',
  windows: 'Windows',
  freebsd: 'FreeBSD',
  'very-easy': 'Very Easy',
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
  insane: 'Insane',
  completed: 'Completed',
  'in-progress': 'In progress',
  abandoned: 'Paused',
  active: 'Active',
  maintained: 'Maintained',
  archived: 'Archived',
  experimental: 'Experimental',
  'security-tool': 'Security tool',
  automation: 'Python automation',
  networking: 'Networking',
  monitoring: 'Security monitoring',
  web: 'Web application',
  'open-source': 'Open source',
  experiment: 'Experiment',
  software: 'Software engineering',
  governance: 'Risk and compliance',
  'vulnerability-research': 'Vulnerability research',
  'tool-comparison': 'Tool comparison',
  'defensive-analysis': 'Defensive analysis',
  'deep-dive': 'Deep dive',
  disclosure: 'Disclosure',
  timelapse: 'Timelapse',
  completion: 'Completion',
  demo: 'Demonstration',
  showcase: 'Project showcase',
  clip: 'Short clip',
  course: 'Course',
  machine: 'Machine',
  certification: 'Certification',
  project: 'Project',
  research: 'Research',
  education: 'Education',
  milestone: 'Milestone',
};
/** Turkish labels; brand and OS names stay as they are. */
export const LABELS_TR: Record<string, string> = {
  lab: 'Ev laboratuvarı',
  other: 'Diğer',
  'very-easy': 'Çok kolay',
  easy: 'Kolay',
  medium: 'Orta',
  hard: 'Zor',
  insane: 'Çok zor',
  completed: 'Tamamlandı',
  'in-progress': 'Devam ediyor',
  abandoned: 'Ara verildi',
  active: 'Aktif',
  retired: 'Emekli',
  maintained: 'Bakımı sürüyor',
  archived: 'Arşivlendi',
  experimental: 'Deneysel',
  'security-tool': 'Güvenlik aracı',
  automation: 'Python otomasyonu',
  networking: 'Ağ',
  monitoring: 'Güvenlik izleme',
  web: 'Web uygulaması',
  'open-source': 'Açık kaynak',
  experiment: 'Deney',
  software: 'Yazılım mühendisliği',
  governance: 'Risk ve uyum',
  'vulnerability-research': 'Zafiyet araştırması',
  'tool-comparison': 'Araç karşılaştırması',
  'defensive-analysis': 'Savunma analizi',
  'deep-dive': 'Derinlemesine inceleme',
  disclosure: 'Bildirim',
  timelapse: 'Hızlandırılmış',
  completion: 'Tamamlama',
  demo: 'Gösterim',
  showcase: 'Proje vitrini',
  clip: 'Kısa klip',
  course: 'Kurs',
  machine: 'Makine',
  certification: 'Sertifika',
  project: 'Proje',
  research: 'Araştırma',
  education: 'Eğitim',
  milestone: 'Kilometre taşı',
  earned: 'Alındı',
  planned: 'Planlandı',
};
export const label = (k: string, lang?: Lang) =>
  (asLang(lang) === 'tr' ? LABELS_TR[k] : undefined) ?? LABELS[k] ?? k.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

export const DIFFICULTY_LEVEL: Record<string, number> = { 'very-easy': 1, easy: 2, medium: 3, hard: 4, insane: 5 };

/* ── Aggregates ───────────────────────────────────────────────────────── */

export async function getStats() {
  const [machines, writeups, projects, notes, research, media] = await Promise.all([
    getMachines(),
    getWriteups(),
    getProjects(),
    getNotes(),
    getResearch(),
    getMedia(),
  ]);
  return {
    machines: machines.filter((m) => m.data.status === 'completed').length,
    // Machine writeups are counted under machines; this is the standalone archive.
    writeups: writeups.filter((w) => !w.data.machine).length,
    projects: projects.length,
    notes: notes.length,
    research: research.length,
    media: media.length,
  };
}

export type TaggedItem = { kind: string; title: string; url: string; date?: Date; description?: string };

/** Every published entry that carries tags, flattened for tag pages. */
export async function getTagIndex(lang?: Lang): Promise<Map<string, TaggedItem[]>> {
  const [machines, writeups, projects, notes, research, media] = await Promise.all([
    getMachines(lang),
    getWriteups(lang),
    getProjects(lang),
    getNotes(lang),
    getResearch(lang),
    getMedia(),
  ]);
  const k = (en: string, tr: string) => (asLang(lang) === 'tr' ? tr : en);
  const items: (TaggedItem & { tags: string[] })[] = [
    ...machines.map((e) => ({ kind: k('Machine', 'Makine'), title: e.data.name, url: href.machine(e.id), date: e.data.completed, description: e.data.summary, tags: e.data.tags })),
    ...writeups
      .filter((e) => !e.data.machine)
      .map((e) => ({ kind: k('Writeup', 'Writeup'), title: e.data.title, url: href.writeup(e.id), date: e.data.pubDate, description: e.data.description, tags: e.data.tags })),
    ...projects.map((e) => ({ kind: k('Project', 'Proje'), title: e.data.title, url: href.project(e.id), date: e.data.pubDate, description: e.data.description, tags: e.data.tags })),
    ...notes.map((e) => ({ kind: k('Note', 'Not'), title: e.data.title, url: href.note(e.id), date: e.data.pubDate, description: e.data.description, tags: e.data.tags })),
    ...research.map((e) => ({ kind: k('Research', 'Araştırma'), title: e.data.title, url: href.research(e.id), date: e.data.pubDate, description: e.data.description, tags: e.data.tags })),
    ...media.map((e) => ({ kind: k('Media', 'Medya'), title: e.data.title, url: '/media/#' + e.id, date: e.data.pubDate, description: e.data.description, tags: e.data.tags })),
  ];
  const map = new Map<string, TaggedItem[]>();
  for (const { tags, ...item } of items) {
    for (const t of tags) {
      if (!map.has(t)) map.set(t, []);
      map.get(t)!.push(item);
    }
  }
  for (const list of map.values()) list.sort((a, b) => time(b.date) - time(a.date));
  return new Map([...map.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])));
}

/* ── Knowledge base ───────────────────────────────────────────────────── */

const CATEGORY_LABELS: Record<string, string> = {
  linux: 'Linux',
  windows: 'Windows',
  networking: 'Networking',
  'active-directory': 'Active Directory',
  web: 'Web security',
  enumeration: 'Enumeration',
  privesc: 'Privilege escalation',
  tooling: 'Security tooling',
  python: 'Python',
  bash: 'Bash',
  powershell: 'PowerShell',
  forensics: 'Digital forensics',
  soc: 'SOC fundamentals',
  monitoring: 'Security monitoring',
  'pre-security': 'TryHackMe · Pre Security',
  'cyber-security-101': 'TryHackMe · Cyber Security 101',
  general: 'General',
};
const CATEGORY_LABELS_TR: Record<string, string> = {
  networking: 'Ağ',
  web: 'Web güvenliği',
  enumeration: 'Keşif',
  privesc: 'Yetki yükseltme',
  tooling: 'Güvenlik araçları',
  forensics: 'Dijital adli bilişim',
  soc: 'SOC temelleri',
  monitoring: 'Güvenlik izleme',
  general: 'Genel',
};
export const categoryLabel = (c: string, lang?: Lang) =>
  (asLang(lang) === 'tr' ? CATEGORY_LABELS_TR[c] : undefined) ?? CATEGORY_LABELS[c] ?? label(c, lang);

/** Folder path below the category, e.g. notes/web/injection/x.md → ['injection']. */
export function noteSubpath(note: Note): string[] {
  const parts = note.id.split('/');
  return parts.length > 2 ? parts.slice(1, -1) : [];
}

export type NoteTree = { category: string; label: string; notes: Note[]; sub: Map<string, Note[]> }[];

export function buildNoteTree(notes: Note[], lang?: Lang): NoteTree {
  const map = new Map<string, { notes: Note[]; sub: Map<string, Note[]> }>();
  for (const n of notes) {
    const c = noteCategory(n);
    if (!map.has(c)) map.set(c, { notes: [], sub: new Map() });
    const sub = noteSubpath(n).join(' / ');
    const bucket = map.get(c)!;
    if (sub) {
      if (!bucket.sub.has(sub)) bucket.sub.set(sub, []);
      bucket.sub.get(sub)!.push(n);
    } else bucket.notes.push(n);
  }
  return [...map.entries()]
    .sort((a, b) => categoryLabel(a[0], lang).localeCompare(categoryLabel(b[0], lang)))
    .map(([category, v]) => ({ category, label: categoryLabel(category, lang), ...v }));
}
