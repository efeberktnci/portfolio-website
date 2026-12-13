/**
 * Writeup archive: platform tabs, difficulty / OS selects, free-text search,
 * tag toggles and date sort. State lives in the URL query
 * (?platform=hackthebox&difficulty=easy&tag=web) so a filtered view can be
 * shared and survives reloads. Year groups hide when they have no matches.
 */
const KEYS = ['platform', 'q', 'difficulty', 'os', 'tag', 'sort'] as const;
const PLATFORM_LABEL: Record<string, string> = {
  hackthebox: 'Hack The Box',
  tryhackme: 'TryHackMe',
  portswigger: 'PortSwigger',
  letsdefend: 'LetsDefend',
  vulnhub: 'VulnHub',
  lab: 'personal lab',
  other: 'other',
};

export function initWriteupFilters() {
  const form = document.querySelector<HTMLFormElement>('[data-wx-form]');
  const resultsEl = document.querySelector<HTMLElement>('[data-wx-results]');
  if (!form || !resultsEl) return;
  const results: HTMLElement = resultsEl;

  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-wx-tab]')];
  const tagBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-wx-tag]')];
  const countEl = form.querySelector<HTMLElement>('[data-wx-count]')!;
  const empty = document.querySelector<HTMLElement>('[data-wx-empty]');
  const emptyTitle = document.querySelector<HTMLElement>('[data-wx-empty-title]');
  const groups = [...results.querySelectorAll<HTMLElement>('.year-group')];
  const items = [...results.querySelectorAll<HTMLElement>('[data-item]')];
  const field = (k: string) => form.elements.namedItem(k) as HTMLInputElement | HTMLSelectElement | null;
  const total = items.length;

  // Restore from URL
  const params = new URLSearchParams(location.search);
  for (const k of KEYS) {
    const v = params.get(k);
    const el = field(k);
    if (v && el) el.value = v;
  }

  function apply() {
    const s = Object.fromEntries(KEYS.map((k) => [k, (field(k)?.value ?? '').trim().toLowerCase()]));
    const words = s.q ? s.q.split(/\s+/) : [];
    let shown = 0;
    for (const el of items) {
      const d = el.dataset;
      const ok =
        (!s.platform || d.platform === s.platform) &&
        (!s.difficulty || d.difficulty === s.difficulty) &&
        (!s.os || d.os === s.os) &&
        (!s.tag || (d.tags ?? '').split(' ').includes(s.tag)) &&
        words.every((w) => (d.text ?? '').includes(w));
      el.hidden = !ok;
      if (ok) shown++;
    }

    // Order: newest or oldest first — years and the items inside them.
    const asc = s.sort === 'date-asc';
    const byDate = (a: HTMLElement, b: HTMLElement) => {
      const ta = a.querySelector('time')?.getAttribute('datetime') ?? '';
      const tb = b.querySelector('time')?.getAttribute('datetime') ?? '';
      return asc ? ta.localeCompare(tb) : tb.localeCompare(ta);
    };
    for (const g of groups) {
      const list = g.querySelector('ol');
      if (list) [...list.children].sort((a, b) => byDate(a as HTMLElement, b as HTMLElement)).forEach((li) => list.append(li));
      g.hidden = !g.querySelector('[data-item]:not([hidden])');
    }
    const parent = groups[0]?.parentElement;
    if (parent) {
      groups
        .sort((a, b) => {
          const ya = Number(a.getAttribute('aria-label')) || 0;
          const yb = Number(b.getAttribute('aria-label')) || 0;
          return asc ? ya - yb : yb - ya;
        })
        .forEach((g) => parent.append(g));
    }

    // Tabs and tag toggles reflect state
    tabs.forEach((t) => {
      const on = (t.dataset.wxTab ?? '') === s.platform;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    tagBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.wxTag === s.tag)));

    const TR = document.documentElement.lang === 'tr';
    countEl.textContent = TR
      ? shown === total ? `${total} writeup` : `${total} writeup içinden ${shown}`
      : shown === total ? `${total} writeup${total === 1 ? '' : 's'}` : `${shown} of ${total} writeups`;
    if (empty) empty.hidden = shown > 0;
    results.hidden = shown === 0;
    if (emptyTitle) {
      const onlyPlatform = s.platform && !s.q && !s.difficulty && !s.os && !s.tag;
      emptyTitle.textContent = onlyPlatform
        ? TR ? `Henüz ${PLATFORM_LABEL[s.platform] ?? s.platform} writeup’ı yayımlanmadı.` : `No ${PLATFORM_LABEL[s.platform] ?? s.platform} writeups published yet.`
        : TR ? 'Bu filtrelere uyan writeup yok.' : 'No writeups match these filters.';
    }

    const url = new URL(location.href);
    for (const k of KEYS) {
      const v = field(k)?.value;
      v && !(k === 'sort' && v === 'date-desc') ? url.searchParams.set(k, v) : url.searchParams.delete(k);
    }
    history.replaceState(null, '', url);
  }

  const setField = (k: string, v: string) => {
    const el = field(k);
    if (el) el.value = v;
    apply();
  };

  // Tabs: click + arrow-key navigation (WAI-ARIA tabs pattern)
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => setField('platform', t.dataset.wxTab ?? ''));
    t.addEventListener('keydown', (e) => {
      const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      const jump = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
      if (!dir && jump < 0) return;
      e.preventDefault();
      const next = tabs[jump >= 0 ? jump : (i + dir + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });

  // Tag toggles: click again to clear
  tagBtns.forEach((b) =>
    b.addEventListener('click', () => {
      const cur = field('tag')?.value ?? '';
      setField('tag', cur === b.dataset.wxTag ? '' : (b.dataset.wxTag ?? ''));
    }),
  );

  // Clear fields directly: calling form.reset() here would re-fire the
  // reset handler below, and it would not clear the hidden inputs anyway.
  const clearAll = () => {
    for (const k of KEYS) {
      const el = field(k);
      if (el) el.value = k === 'sort' ? 'date-desc' : '';
    }
    apply();
  };
  document.querySelector('[data-wx-clear]')?.addEventListener('click', clearAll);

  form.addEventListener('input', apply);
  form.addEventListener('change', apply);
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('reset', (e) => {
    e.preventDefault();
    clearAll();
  });
  apply();
}
