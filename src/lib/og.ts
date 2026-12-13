/**
 * Build-time social images (Open Graph 1200×630 and portrait 1080×1350)
 * rendered locally with Satori → resvg. No external services, no API keys.
 */
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { identity } from '../site.config';

const fontDir = (pkg: string) => join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files');
let fonts: { name: string; data: Buffer; weight: 400 | 500 | 700; style: 'normal' }[] | undefined;
function loadFonts() {
  fonts ??= [
    { name: 'Grotesk', data: readFileSync(join(fontDir('space-grotesk'), 'space-grotesk-latin-500-normal.woff')), weight: 500, style: 'normal' },
    { name: 'Grotesk', data: readFileSync(join(fontDir('space-grotesk'), 'space-grotesk-latin-700-normal.woff')), weight: 700, style: 'normal' },
    { name: 'Inter', data: readFileSync(join(fontDir('inter'), 'inter-latin-400-normal.woff')), weight: 400, style: 'normal' },
    { name: 'Mono', data: readFileSync(join(fontDir('jetbrains-mono'), 'jetbrains-mono-latin-500-normal.woff')), weight: 500, style: 'normal' },
  ];
  return fonts;
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: unknown[]): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.flat().filter((c) => c !== null && c !== false && c !== undefined) },
});

export interface OgInput {
  kind: string;
  title: string;
  subtitle?: string;
  meta?: string[];
  /** 1–4: draws a difficulty meter */
  level?: number;
  host: string;
}

const C = {
  bg: '#08080b',
  line: '#24242e',
  text: '#f4f4f5',
  text2: '#b4b4bd',
  text3: '#85858f',
  accent: '#a78bfa',
};
const LEVEL_COLORS = ['#34d399', '#f5b454', '#fb7185', '#c084fc'];

function mark(size: number) {
  return h(
    'div',
    { width: size, height: size, position: 'relative' },
    h('div', { position: 'absolute', left: 0, top: 0, width: size * 0.42, height: size * 0.42, borderLeft: `3px solid ${C.text}`, borderTop: `3px solid ${C.text}` }),
    h('div', { position: 'absolute', right: 0, bottom: 0, width: size * 0.42, height: size * 0.42, borderRight: `3px solid ${C.text}`, borderBottom: `3px solid ${C.text}` }),
    h('div', { position: 'absolute', left: size * 0.4, top: size * 0.4, width: size * 0.2, height: size * 0.2, background: C.accent }),
  );
}

function meter(level: number) {
  return h(
    'div',
    { alignItems: 'flex-end', gap: 5 },
    ...[1, 2, 3, 4].map((i) => h('div', { width: 7, height: 10 + i * 6, background: i <= level ? LEVEL_COLORS[level - 1] : C.line })),
  );
}

function card(o: OgInput, w: number, hgt: number) {
  const portrait = hgt > w;
  const titleSize = portrait ? (o.title.length > 60 ? 76 : 92) : o.title.length > 70 ? 54 : o.title.length > 40 ? 64 : 76;
  return h(
    'div',
    {
      width: w,
      height: hgt,
      boxSizing: 'border-box',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: portrait ? 84 : 72,
      background: C.bg,
      backgroundImage: `radial-gradient(circle at 85% 15%, rgba(167,139,250,0.18), rgba(8,8,11,0) 55%)`,
      color: C.text,
      fontFamily: 'Inter',
      position: 'relative',
    },
    // hairline frame
    h('div', { position: 'absolute', left: 32, top: 32, right: 32, bottom: 32, border: `1px solid ${C.line}` }),
    // top bar
    h(
      'div',
      { justifyContent: 'space-between', alignItems: 'center', width: '100%' },
      h('div', { alignItems: 'center', gap: 18 }, mark(40), h('div', { fontFamily: 'Grotesk', fontWeight: 700, fontSize: 32, letterSpacing: -1 }, identity.alias, h('span', { color: C.accent }, '.'))),
      h('div', { fontFamily: 'Mono', fontSize: 20, color: C.accent, letterSpacing: 3, textTransform: 'uppercase' }, o.kind),
    ),
    // title block
    h(
      'div',
      { flexDirection: 'column', gap: 24, maxWidth: portrait ? 900 : 1000 },
      h('div', { fontFamily: 'Grotesk', fontWeight: 500, fontSize: titleSize, lineHeight: 1.04, letterSpacing: -2.5 }, o.title),
      o.subtitle ? h('div', { fontSize: portrait ? 32 : 26, color: C.text2, lineHeight: 1.4 }, o.subtitle.length > 150 ? o.subtitle.slice(0, 147) + '…' : o.subtitle) : null,
    ),
    // footer
    h(
      'div',
      { justifyContent: 'space-between', alignItems: 'flex-end', width: '100%', borderTop: `1px solid ${C.line}`, paddingTop: 24 },
      h(
        'div',
        { alignItems: 'center', gap: 22, fontFamily: 'Mono', fontSize: 20, color: C.text2, textTransform: 'uppercase', letterSpacing: 2 },
        o.level ? meter(o.level) : null,
        ...(o.meta ?? []).map((m, i) => h('div', { color: i === 0 ? C.text : C.text2 }, m)),
      ),
      h('div', { fontFamily: 'Mono', fontSize: 18, color: C.text3 }, o.host),
    ),
  );
}

export async function renderPng(o: OgInput, size: 'og' | 'portrait' = 'og'): Promise<Uint8Array> {
  const [w, hgt] = size === 'og' ? [1200, 630] : [1080, 1350];
  const svg = await satori(card(o, w, hgt) as any, { width: w, height: hgt, fonts: loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng();
}
