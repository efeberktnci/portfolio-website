/**
 * Machine archive: filter, search, sort and view toggle. State lives in the
 * URL query (?os=linux&difficulty=hard&view=list) so filtered views are
 * shareable and survive reloads.
 */
const KEYS = ['q', 'platform', 'os', 'difficulty', 'status', 'tag', 'sort'] as const;
const LEVEL: Record<string, number> = { 'very-easy': 1, easy: 2, medium: 3, hard: 4, insane: 5 };

export function initMachineFilters() {
  const form = document.querySelector<HTMLFormElement>('[data-mx-form]');
  if (!form) return;
  const views = [...document.querySelectorAll<HTMLElement>('[data-mx-view]')];
  const viewBtns = [...form.querySelectorAll<HTMLButtonElement>('[data-view]')];
  const countEl = form.querySelector<HTMLElement>('[data-mx-count]')!;
  const empty = document.querySelector<HTMLElement>('[data-mx-empty]');
  const field = (k: string) => form.elements.namedItem(k) as HTMLInputElement | HTMLSelectElement | null;

  // Restore from URL
  const params = new URLSearchParams(location.search);
  for (const k of KEYS) {
    const v = params.get(k);
    const el = field(k);
    if (v && el) el.value = v;
  }
  let view = params.get('view') === 'list' ? 'list' : 'grid';

  function apply() {
    const state = Object.fromEntries(KEYS.map((k) => [k, (field(k)?.value ?? '').trim().toLowerCase()]));
    let shown = 0;
    for (const container of views) {
      const items = [...container.querySelectorAll<HTMLElement>('[data-item]')];
      for (const el of items) {
        const d = el.dataset;
        const tags = (d.tags ?? '').split(' ');
        const words = state.q ? state.q.split(/\s+/) : [];
        const ok =
          (!state.platform || d.platform === state.platform) &&
          (!state.os || d.os === state.os) &&
          (!state.difficulty || d.difficulty === state.difficulty) &&
          (!state.status || d.status === state.status) &&
          (!state.tag || tags.includes(state.tag)) &&
          words.every((w) => d.name!.includes(w) || tags.some((t) => t.includes(w)));
        el.hidden = !ok;
        if (ok && container.dataset.mxView === view) shown++;
      }
      // Sort in place
      const parent = items[0]?.parentElement;
      if (parent) {
        const sorted = items.sort((a, b) => {
          switch (state.sort) {
            case 'date-asc':
              return (a.dataset.date || '9999').localeCompare(b.dataset.date || '9999');
            case 'name':
              return a.dataset.name!.localeCompare(b.dataset.name!);
            case 'difficulty':
              return LEVEL[a.dataset.difficulty!] - LEVEL[b.dataset.difficulty!];
            default:
              return (b.dataset.date || '').localeCompare(a.dataset.date || '');
          }
        });
        sorted.forEach((el) => parent.append(el));
      }
    }
    views.forEach((v) => (v.hidden = v.dataset.mxView !== view));
    viewBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    countEl.textContent = document.documentElement.lang === 'tr' ? `${shown} makine` : `${shown} machine${shown === 1 ? '' : 's'}`;
    if (empty) empty.hidden = shown > 0;

    const url = new URL(location.href);
    for (const k of KEYS) {
      const v = field(k)?.value;
      v && !(k === 'sort' && v === 'date-desc') ? url.searchParams.set(k, v) : url.searchParams.delete(k);
    }
    view === 'list' ? url.searchParams.set('view', 'list') : url.searchParams.delete('view');
    history.replaceState(null, '', url);
  }

  form.addEventListener('input', apply);
  form.addEventListener('change', apply);
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('reset', () => setTimeout(apply));
  viewBtns.forEach((b) =>
    b.addEventListener('click', () => {
      view = b.dataset.view === 'list' ? 'list' : 'grid';
      apply();
    }),
  );
  apply();
}
