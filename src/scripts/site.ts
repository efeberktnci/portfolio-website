/**
 * Site-wide progressive enhancements. Everything here is optional: every page
 * is fully readable with JavaScript disabled.
 */
const root = document.documentElement;
root.classList.replace('no-js', 'js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
/** UI strings for this page's language: t(english, turkish). */
const TR = root.lang === 'tr';
const t = (en: string, tr: string) => (TR ? tr : en);

addEventListener('pageshow', () => document.querySelectorAll('.lang.is-switching').forEach((el) => el.classList.remove('is-switching')));

/* ── Language switch ───────────────────────────────────────────────────
   Remember the choice and keep the reader's place: the scroll position is
   carried over as a fraction of the page, since the two languages differ a
   little in length. */
document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) =>
  a.addEventListener('click', () => {
    if (a.getAttribute('aria-current') !== 'true') a.closest('.lang')?.classList.add('is-switching');
    try {
      localStorage.setItem('lang', a.dataset.langSwitch!);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max > 0 && scrollY > 0) sessionStorage.setItem('lang-scroll', String(scrollY / max));
    } catch {
      /* storage blocked: the switch still navigates */
    }
  }),
);
try {
  const at = sessionStorage.getItem('lang-scroll');
  if (at) {
    sessionStorage.removeItem('lang-scroll');
    const go = () => scrollTo({ top: Number(at) * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' });
    if (document.readyState === 'complete') go();
    else addEventListener('load', go, { once: true });
  }
} catch {
  /* ignore */
}

/* ── Reveal on scroll ──────────────────────────────────────────────────── */
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduced || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  revealables.forEach((el) => io.observe(el));
}

/* ── Code blocks: frame, language label, copy button ──────────────────── */
const TERMINAL = new Set(['console', 'shellsession', 'shell-session', 'terminal', 'output', 'sh-session']);
const LANG_LABEL: Record<string, string> = {
  console: 'Terminal',
  shellsession: 'Terminal',
  'shell-session': 'Terminal',
  terminal: 'Terminal',
  output: TR ? 'Çıktı' : 'Output',
  sh: 'Shell',
  bash: 'Bash',
  zsh: 'Zsh',
  powershell: 'PowerShell',
  ps1: 'PowerShell',
  py: 'Python',
  python: 'Python',
  js: 'JavaScript',
  ts: 'TypeScript',
  plaintext: TR ? 'Metin' : 'Text',
  txt: TR ? 'Metin' : 'Text',
  text: TR ? 'Metin' : 'Text',
};
const COPY_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';

function copyText(pre: HTMLPreElement, terminal: boolean): string {
  const text = pre.querySelector('code')?.innerText ?? pre.innerText;
  if (!terminal) return text.replace(/\n$/, '');
  // In terminal blocks copy only the commands, never the output.
  const cmds = text
    .split('\n')
    .filter((l) => /^\s*(\$|❯|#|PS [^>]*>)\s/.test(l))
    .map((l) => l.replace(/^\s*(\$|❯|#|PS [^>]*>)\s/, ''));
  return cmds.length ? cmds.join('\n') : text;
}

document.querySelectorAll<HTMLPreElement>('.prose pre.astro-code').forEach((pre) => {
  if (pre.closest('.code-frame')) return;
  const lang = (pre.dataset.language ?? 'text').toLowerCase();
  const terminal = TERMINAL.has(lang);
  const frame = document.createElement('div');
  frame.className = 'code-frame' + (terminal ? ' code-frame--terminal' : '');
  const bar = document.createElement('div');
  bar.className = 'code-frame__bar';
  const label = document.createElement('span');
  label.className = 'code-frame__lang';
  label.textContent = LANG_LABEL[lang] ?? lang;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn';
  btn.innerHTML = `${COPY_ICON}<span>${t('Copy', 'Kopyala')}</span>`;
  btn.setAttribute('aria-label', t(`Copy ${label.textContent} code`, `${label.textContent} kodunu kopyala`));
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyText(pre, terminal));
      btn.dataset.state = 'copied';
      btn.querySelector('span')!.textContent = t('Copied', 'Kopyalandı');
    } catch {
      btn.querySelector('span')!.textContent = t('Press Ctrl+C', 'Ctrl+C’ye basın');
    }
    setTimeout(() => {
      delete btn.dataset.state;
      btn.querySelector('span')!.textContent = t('Copy', 'Kopyala');
    }, 1800);
  });
  bar.append(label, btn);
  pre.replaceWith(frame);
  frame.append(bar, pre);
});

/* ── Tables scroll inside their own box ───────────────────────────────── */
document.querySelectorAll<HTMLTableElement>('.prose table').forEach((table) => {
  if (table.parentElement?.classList.contains('table-scroll')) return;
  const box = document.createElement('div');
  box.className = 'table-scroll';
  box.tabIndex = 0;
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', t('Scrollable table', 'Kaydırılabilir tablo'));
  table.replaceWith(box);
  box.append(table);
});

/* ── Heading anchors ──────────────────────────────────────────────────── */
document.querySelectorAll<HTMLHeadingElement>('.prose :is(h2, h3)[id]').forEach((h) => {
  const a = document.createElement('a');
  a.href = `#${h.id}`;
  a.className = 'heading-anchor';
  a.textContent = '#';
  a.setAttribute('aria-label', t(`Link to section: ${h.textContent}`, `Bölüme bağlantı: ${h.textContent}`));
  h.append(a);
});

/* ── Image lightbox ───────────────────────────────────────────────────── */
const box = document.querySelector<HTMLElement>('[data-lightbox]');
if (box) {
  const big = box.querySelector('img')!;
  const closeBtn = box.querySelector('button')!;
  let opener: HTMLElement | null = null;
  const close = () => {
    box.hidden = true;
    big.removeAttribute('src');
    opener?.focus();
  };
  document.querySelectorAll<HTMLImageElement>('[data-zoom] img').forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', t(`Enlarge image: ${img.alt || 'figure'}`, `Görseli büyüt: ${img.alt || 'şekil'}`));
    const open = () => {
      opener = img;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      box.hidden = false;
      closeBtn.focus();
    };
    img.addEventListener('click', open);
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && !box.hidden && close());
}

/* ── Mermaid diagrams: load the renderer only if a diagram is on screen ─ */
const diagrams = [...document.querySelectorAll<HTMLElement>('pre.mermaid, pre:has(> code.language-mermaid)')];
if (diagrams.length) {
  diagrams.forEach((d) => d.classList.add('mermaid-src'));
  const render = async () => {
    const { default: mermaid } = await import('mermaid');
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      fontFamily: 'Inter Variable, Inter, sans-serif',
      themeVariables: {
        darkMode: true,
        background: '#0d0d12',
        primaryColor: '#15151d',
        primaryBorderColor: '#a78bfa',
        primaryTextColor: '#f4f4f5',
        secondaryColor: '#101016',
        tertiaryColor: '#101016',
        lineColor: '#71717a',
        textColor: '#d4d4d8',
        fontSize: '14px',
      },
    });
    for (const [i, pre] of diagrams.entries()) {
      const src = pre.textContent ?? '';
      try {
        const { svg } = await mermaid.render(`mmd-${i}`, src);
        const fig = document.createElement('figure');
        fig.className = 'mermaid-frame';
        fig.setAttribute('role', 'img');
        fig.setAttribute('aria-label', t('Diagram', 'Diyagram'));
        fig.innerHTML = svg;
        pre.replaceWith(fig);
      } catch (err) {
        console.warn('Mermaid diagram failed to render', err);
      }
    }
  };
  const io = new IntersectionObserver((entries, obs) => {
    if (entries.some((e) => e.isIntersecting)) {
      obs.disconnect();
      render();
    }
  });
  diagrams.forEach((d) => io.observe(d));
}

/* ── Copy-link buttons ────────────────────────────────────────────────── */
document.querySelectorAll<HTMLButtonElement>('[data-copy-link]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const url = btn.dataset.copyLink || location.href;
    const label = btn.querySelector('[data-label]');
    try {
      await navigator.clipboard.writeText(url);
      if (label) label.textContent = t('Link copied', 'Bağlantı kopyalandı');
    } catch {
      if (label) label.textContent = t('Copy failed', 'Kopyalanamadı');
    }
    setTimeout(() => label && (label.textContent = t('Copy link', 'Bağlantıyı kopyala')), 1800);
  });
});

/* ── Table of contents: highlight the section being read ──────────────── */
const toc = document.querySelector<HTMLElement>('[data-toc]');
if (toc && 'IntersectionObserver' in window) {
  const links = new Map<string, HTMLAnchorElement>();
  toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => links.set(decodeURIComponent(a.hash.slice(1)), a));
  const visible = new Set<string>();
  const heads = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
      const current = heads.find((h) => visible.has(h.id));
      if (!current) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      links.get(current.id)?.setAttribute('aria-current', 'location');
    },
    { rootMargin: '-80px 0px -70% 0px' },
  );
  heads.forEach((h) => spy.observe(h));
}

/* ── Platform-correct modifier key in shortcut hints ──────────────────── */
if (/Mac|iPhone|iPad/.test(navigator.platform)) {
  document.querySelectorAll('[data-mod]').forEach((k) => (k.textContent = '⌘'));
}

/* ── Pointer effects (fine pointers only) ─────────────────────────────────
   Cards: a soft light and a lit edge follow the cursor. CTAs marked
   data-magnetic lean toward it. Both respond only to the visitor's own
   movement, so they stay on under reduced motion — except the magnetic
   pull, which is movement of the page itself and is skipped there. */
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const SPOT = '.mc, .pj__item, .md, .stats__cell, .work__lead, .work__item, .el__row, .mt__row, .kb-card';
if (fine) {
  document.querySelectorAll<HTMLElement>(SPOT).forEach((el) => {
    el.classList.add('spot');
    const glow = document.createElement('span');
    glow.className = 'spot__glow';
    glow.setAttribute('aria-hidden', 'true');
    const edge = document.createElement('span');
    edge.className = 'spot__edge';
    edge.setAttribute('aria-hidden', 'true');
    el.prepend(glow, edge);
  });
  let spotRaf = 0;
  document.addEventListener(
    'pointermove',
    (e) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>('.spot');
      if (!card || spotRaf) return;
      spotRaf = requestAnimationFrame(() => {
        spotRaf = 0;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    },
    { passive: true },
  );

  if (!reduced) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        el.style.transform = `translate(${dx * 5}px, ${dy * 4}px)`;
      });
      el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
  }
}

/* ── Reading progress (articles) ──────────────────────────────────────── */
const readbar = document.querySelector<HTMLElement>('[data-readbar]');
const article = document.querySelector<HTMLElement>('.art');
if (readbar && article) {
  let rbRaf = 0;
  const update = () => {
    rbRaf = 0;
    const r = article.getBoundingClientRect();
    const total = r.height - innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
    readbar.style.transform = `scaleX(${p})`;
  };
  addEventListener('scroll', () => (rbRaf ||= requestAnimationFrame(update)), { passive: true });
  addEventListener('resize', update, { passive: true });
  update();
}
