/**
 * Kill-chain particle hero (see KillChain.astro).
 *
 * Each stage is rendered once to an offscreen canvas; its lit pixels become
 * particle targets. Particles spring toward their targets, are pushed away
 * by the pointer, and brighten with speed. One canvas, no dependencies; the
 * loop runs only while the figure is on screen and the tab is visible.
 */
type Stage = { word: string; label: string; side: 'attack' | 'defense' | 'both' };
type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; s: number };

const COLORS: Record<Stage['side'], [number, number, number]> = {
  attack: [167, 139, 250],
  defense: [52, 211, 153],
  both: [244, 244, 245],
};
const TR = document.documentElement.lang === 'tr';
const SIDE_LABEL: Record<Stage['side'], string> = TR
  ? { attack: '· saldırgan', defense: '· savunan', both: '' }
  : { attack: '· attacker', defense: '· defender', both: '' };
const AUTOPLAY_MS = 4200;

export function initKillChain() {
  const fig = document.querySelector<HTMLElement>('[data-kc]');
  const canvas = fig?.querySelector('canvas');
  const ctx = canvas?.getContext('2d');
  if (!fig || !canvas || !ctx) return;

  const stages: Stage[] = JSON.parse(fig.dataset.stages ?? '[]');
  const noEl = fig.querySelector<HTMLElement>('[data-kc-no]')!;
  const wordEl = fig.querySelector<HTMLElement>('[data-kc-word]')!;
  const sideEl = fig.querySelector<HTMLElement>('[data-kc-side]')!;
  const steps = [...fig.querySelectorAll<HTMLButtonElement>('[data-kc-step]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (matchMedia('(pointer: coarse)').matches) {
    const hint = fig.querySelector<HTMLElement>('.kc__hint');
    if (hint) hint.textContent = TR ? 'Saldırı zincirini ilerletmek için dokunun' : 'Tap to advance the kill chain';
  }
  const font = getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim() || 'sans-serif';

  let W = 0;
  let H = 0;
  let ps: P[] = [];
  let idx = 0;
  const col = [...COLORS[stages[0]?.side ?? 'both']];
  const pointer = { x: -1e4, y: -1e4, inside: false };
  let lastInput = 0;
  let lastAdvance = performance.now();
  let running = false;
  let visible = true;
  let raf = 0;
  let first = true;

  function targets(stage: Stage): [number, number][] {
    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.round(W));
    off.height = Math.max(1, Math.round(H));
    const o = off.getContext('2d')!;
    o.fillStyle = '#fff';
    if (stage.word) {
      const fs = Math.min(H * 0.4, (W * 0.88) / (stage.word.length * 0.6));
      o.font = `700 ${fs}px ${font}`;
      o.textAlign = 'center';
      o.textBaseline = 'middle';
      o.fillText(stage.word, W / 2, H / 2);
    } else {
      // the site's viewfinder mark
      const s = Math.min(W, H) * 0.44;
      const x = W / 2;
      const y = H / 2;
      const t = s * 0.1;
      o.fillRect(x - s / 2, y - s / 2, s * 0.38, t);
      o.fillRect(x - s / 2, y - s / 2, t, s * 0.38);
      o.fillRect(x + s / 2 - s * 0.38, y + s / 2 - t, s * 0.38, t);
      o.fillRect(x + s / 2 - t, y + s / 2 - s * 0.38, t, s * 0.38);
      o.fillRect(x - s * 0.1, y - s * 0.1, s * 0.2, s * 0.2);
    }
    const data = o.getImageData(0, 0, off.width, off.height).data;
    const gap = Math.max(3, Math.round(Math.sqrt((W * H) / 11000)));
    const pts: [number, number][] = [];
    for (let y = 0; y < off.height; y += gap) for (let x = 0; x < off.width; x += gap) if (data[(y * off.width + x) * 4 + 3] > 128) pts.push([x, y]);
    for (let k = pts.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [pts[k], pts[j]] = [pts[j], pts[k]];
    }
    return pts;
  }

  function setStage(i: number, kick = true) {
    idx = ((i % stages.length) + stages.length) % stages.length;
    const st = stages[idx];
    const pts = targets(st);
    if (!pts.length) return;
    while (ps.length < pts.length) {
      const start = first && !reduced ? { x: Math.random() * W, y: Math.random() * H } : { x: W / 2, y: H / 2 };
      ps.push({ ...start, vx: 0, vy: 0, tx: 0, ty: 0, s: Math.random() });
    }
    ps.length = pts.length;
    ps.forEach((p, k) => {
      const [tx, ty] = pts[k];
      p.tx = tx;
      p.ty = ty;
      if (reduced && first) {
        p.x = tx;
        p.y = ty;
      } else if (kick) {
        p.vx += (Math.random() - 0.5) * 16;
        p.vy += (Math.random() - 0.5) * 16;
      }
    });
    first = false;
    noEl.textContent = String(idx).padStart(2, '0');
    wordEl.textContent = st.label;
    sideEl.textContent = SIDE_LABEL[st.side];
    fig!.dataset.side = st.side;
    steps.forEach((b, k) => b.setAttribute('aria-pressed', String(k === idx)));
    lastAdvance = performance.now();
    wake();
  }

  function resize() {
    const r = canvas!.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width;
    H = r.height;
    canvas!.width = Math.round(W * dpr);
    canvas!.height = Math.round(H * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.fillStyle = '#08080b';
    ctx!.fillRect(0, 0, W, H);
    setStage(idx, false);
  }

  function step(now: number) {
    // autoplay through the chain while nobody is interacting
    if (!reduced && !pointer.inside && now - lastInput > 3000 && now - lastAdvance > AUTOPLAY_MS) setStage(idx + 1);

    const target = COLORS[stages[idx].side];
    for (let i = 0; i < 3; i++) col[i] += (target[i] - col[i]) * 0.06;

    ctx!.fillStyle = 'rgba(8,8,11,0.34)';
    ctx!.fillRect(0, 0, W, H);

    const R = Math.max(40, Math.min(W, H) * 0.1); // scatter radius — kept small
    let moving = 0;
    for (const p of ps) {
      if (pointer.inside) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / R) * 6;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
      }
      p.vx += (p.tx - p.x) * 0.045;
      p.vy += (p.ty - p.y) * 0.045;
      p.vx *= 0.82;
      p.vy *= 0.82;
      p.x += p.vx;
      p.y += p.vy;
      const sp = Math.min(1, Math.hypot(p.vx, p.vy) / 6);
      if (sp > 0.02) moving++;
      const c0 = Math.round(col[0] + (255 - col[0]) * sp * 0.6);
      const c1 = Math.round(col[1] + (255 - col[1]) * sp * 0.6);
      const c2 = Math.round(col[2] + (255 - col[2]) * sp * 0.6);
      ctx!.fillStyle = `rgba(${c0},${c1},${c2},${0.55 + 0.45 * p.s})`;
      const z = 1.2 + p.s * 1.2;
      ctx!.fillRect(p.x - z / 2, p.y - z / 2, z, z);
    }
    return moving;
  }

  function frame(now: number) {
    const moving = step(now);
    // under reduced motion, stop the loop once everything has settled
    if (reduced && !pointer.inside && moving === 0) {
      running = false;
      return;
    }
    raf = running ? requestAnimationFrame(frame) : 0;
  }
  function wake() {
    if (!visible || document.hidden || running || !W) return;
    running = true;
    raf = requestAnimationFrame(frame);
  }
  function sleep() {
    running = false;
    cancelAnimationFrame(raf);
  }

  // ── input ──
  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const p = local(e);
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.inside = true;
    lastInput = performance.now();
    wake();
  });
  canvas.addEventListener('pointerleave', () => {
    pointer.inside = false;
    pointer.x = pointer.y = -1e4;
    lastInput = performance.now();
  });
  canvas.addEventListener('click', () => {
    fig.setAttribute('data-touched', '');
    lastInput = performance.now();
    setStage(idx + 1);
  });
  steps.forEach((b, k) =>
    b.addEventListener('click', () => {
      fig.setAttribute('data-touched', '');
      lastInput = performance.now();
      setStage(k);
    }),
  );

  // ── lifecycle ──
  new ResizeObserver(() => resize()).observe(canvas);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? wake() : sleep();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? sleep() : wake()));

  // Wait for the display font so the words are set in the site's type.
  const fam = font.split(',')[0].trim();
  (document.fonts?.load ? document.fonts.load(`700 64px ${fam}`).catch(() => undefined) : Promise.resolve()).then(() => resize());
}
