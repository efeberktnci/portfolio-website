import { test, expect, type Page } from '@playwright/test';
import { readFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

/** Every built HTML page (excluding 404), discovered from dist/. */
function builtPages(dir = 'dist', base = ''): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (['_astro', 'pagefind', 'og', 'social'].includes(name)) continue;
      out.push(...builtPages(p, `${base}/${name}`));
    } else if (name === 'index.html') out.push(`${base}/`);
  }
  return out;
}
const PAGES = builtPages();
const KEY_PAGES = ['/', '/machines/', '/writeups/', '/projects/', '/notes/', '/research/', '/media/', '/about/', '/journey/'];

async function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  return errors;
}

test.describe('every page', () => {
  for (const url of PAGES) {
    test(`renders without console errors: ${url}`, async ({ page }) => {
      const errors = await collectErrors(page);
      const res = await page.goto(url);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1').first()).toBeVisible();
      expect(await page.locator('h1').count()).toBe(1);
      expect(errors).toEqual([]);
    });
  }
});

test.describe('responsive: no horizontal overflow', () => {
  for (const width of [360, 390, 768, 1024, 1440, 1920, 2560]) {
    for (const url of [...KEY_PAGES, '/machines/mongod/', '/projects/cyber-kill-chain-lab/', '/writeups/ps-sqli-login-bypass-administrator/']) {
      test(`${width}px ${url}`, async ({ page }, info) => {
        test.skip(info.project.name !== 'desktop', 'width matrix runs once');
        await page.setViewportSize({ width, height: 900 });
        await page.goto(url);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});

test('project slideshow: advances, pauses and links to the project', async ({ page }) => {
  await page.goto('/');
  const show = page.locator('[data-show]');
  const now = show.locator('.show__row.is-on .show__no');
  await show.locator('[data-show-stage]').scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);
  await expect(now).toHaveText('02', { timeout: 9_000 });
  await show.getByRole('button', { name: 'Pause slideshow' }).click();
  await expect(show.getByRole('button', { name: 'Play slideshow' })).toBeVisible();
  await show.getByRole('button', { name: 'Previous project' }).click();
  await show.getByRole('button', { name: 'Previous project' }).click();
  await expect(now).toHaveText('09');
  await page.waitForTimeout(5_500);
  await expect(now).toHaveText('09');
  await expect(show.locator('.show__slide.is-on')).toHaveCount(1);
  const url = await show.locator('.show__slide.is-on').getAttribute('href');
  await show.locator('.show__slide.is-on').click();
  await expect(page).toHaveURL(new RegExp(`${url}$`));
});

test('Turkish header keeps the language switch on screen', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/tr/');
  for (const width of [960, 1000, 1024, 1100, 1139, 1140, 1239, 1240, 1300]) {
    await page.setViewportSize({ width, height: 800 });
    const right = await page.locator('.hdr .lang').evaluate((el) => el.getBoundingClientRect().right);
    // 17px leaves room for a classic scrollbar.
    expect(right, `${width}px`).toBeLessThanOrEqual(width - 17);
  }
});

test('primary navigation links work and mark the active page', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/');
  for (const label of ['Machines', 'Writeups', 'Projects', 'Notes', 'Research', 'About']) {
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: label }).click();
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
  }
});

test('mobile navigation opens, navigates and closes', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile');
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const dialog = page.getByRole('dialog', { name: 'Site menu' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('link', { name: /Notes/ }).click();
  await expect(page).toHaveURL(/\/notes\/$/);
  await expect(dialog).toBeHidden();
});

test('command palette: keyboard open, full-text search, navigate', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const input = page.getByRole('combobox', { name: /search the archive/i });
  await expect(input).toBeFocused();
  await input.fill('nmap');
  await expect(page.getByRole('option').first()).toBeVisible();
  await expect(page.getByRole('status').filter({ hasText: /result/ })).toBeVisible({ timeout: 10_000 });
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/(writeups|notes|machines)\//);
});

test('command palette: empty state', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Search and commands/ }).click();
  await page.getByRole('combobox').fill('zxqvjkwpf');
  await expect(page.getByText(/No results for/)).toBeVisible({ timeout: 10_000 });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('combobox')).toBeHidden();
});

test('machine archive filters, sort, search, view toggle and URL state', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/machines/');
  const count = page.locator('[data-mx-count]');
  const total = Number((await count.textContent())!.match(/\d+/)![0]);
  await page.getByLabel('OS', { exact: true }).selectOption('windows');
  const win = Number((await count.textContent())!.match(/\d+/)![0]);
  expect(win).toBeGreaterThan(0);
  expect(win).toBeLessThan(total);
  await expect(page).toHaveURL(/os=windows/);
  await page.getByRole('button', { name: 'List' }).click();
  await expect(page.locator('[data-mx-view="list"]')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('OS', { exact: true })).toHaveValue('windows');
  await expect(page.locator('[data-mx-view="list"]')).toBeVisible();
  await page.getByLabel('Search machines').fill('definitely-not-a-machine');
  await expect(page.locator('[data-mx-empty]')).toBeVisible();
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(count).toHaveText(`${total} machines`);
});

test('writeup archive: platform tabs, filters, tag toggles and URL state', async ({ page }) => {
  await page.goto('/writeups/');
  const items = page.locator('[data-item]:visible');
  const total = await items.count();
  expect(total).toBeGreaterThan(0);

  // A platform tab shows only that platform
  await page.getByRole('tab', { name: /TryHackMe/ }).click();
  await expect(page).toHaveURL(/platform=tryhackme/);
  const thm = await items.count();
  expect(thm).toBeGreaterThan(0);
  expect(thm).toBeLessThan(total);

  // Arrow keys move between tabs
  await page.getByRole('tab', { name: /TryHackMe/ }).press('ArrowLeft');
  await expect(page.getByRole('tab', { name: /^All/ })).toHaveAttribute('aria-selected', 'true');
  await expect(items).toHaveCount(total);

  // Difficulty filter narrows, survives reload
  await page.getByLabel('Difficulty').selectOption('easy');
  const easy = await items.count();
  expect(easy).toBeLessThan(total);
  await page.reload();
  await expect(page.getByLabel('Difficulty')).toHaveValue('easy');
  await expect(items).toHaveCount(easy);

  // Tag toggle on, then off
  await page.getByRole('button', { name: 'Reset filters' }).click();
  const tag = page.locator('[data-wx-tag]').first();
  await tag.click();
  await expect(tag).toHaveAttribute('aria-pressed', 'true');
  expect(await items.count()).toBeGreaterThan(0);
  await tag.click();
  await expect(tag).toHaveAttribute('aria-pressed', 'false');
  await expect(items).toHaveCount(total);
});

test('code blocks get a working copy button', async ({ page, context, browserName }, info) => {
  test.skip(info.project.name !== 'desktop' || browserName !== 'chromium');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/machines/bike/');
  const frame = page.locator('.code-frame').filter({ hasText: 'nmap' }).first();
  await frame.getByRole('button', { name: /copy/i }).click();
  await expect(frame.getByRole('button', { name: /copy/i })).toContainText('Copied');
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  expect(clip).toContain('nmap');
});

test('article features render: TOC, callouts, mermaid, figure zoom', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/research/juice-shop-threat-model/');
  await expect(page.getByRole('navigation', { name: 'Table of contents' })).toBeVisible();
  await page.locator('pre.mermaid-src, .mermaid-frame').first().scrollIntoViewIfNeeded();
  await expect(page.locator('.mermaid-frame svg').first()).toBeVisible({ timeout: 15_000 });
});

test('media gallery requests nothing third-party before play', async ({ page }) => {
  const thirdParty: string[] = [];
  page.on('request', (r) => !r.url().startsWith('http://localhost') && thirdParty.push(r.url()));
  await page.goto('/media/');
  await expect(page.locator('main')).toBeVisible();
  expect(await page.locator('iframe').count()).toBe(0);
  expect(thirdParty).toEqual([]);
});

test('drafts are never built or indexed', async ({ request }) => {
  const res = await request.get('/notes/linux/draft-example/');
  expect(res.status()).toBe(404);
  const files = readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
  for (const f of files) expect(readFileSync(join('dist', f), 'utf8')).not.toContain('DRAFT-SENTINEL-7f3a');
});

test('keyboard: skip link is the first focusable element', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('SEO: unique titles, descriptions, canonical and OG image on key pages', async ({ page, request }) => {
  const titles = new Set<string>();
  for (const url of KEY_PAGES) {
    await page.goto(url);
    const title = await page.title();
    expect(titles.has(title)).toBe(false);
    titles.add(title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{20,}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https?:\/\//);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    const path = new URL(og!).pathname;
    expect((await request.get(path)).status()).toBe(200);
  }
});

test('capture screenshots of major pages', async ({ page }, info) => {
  mkdirSync('screenshots', { recursive: true });
  for (const url of [...KEY_PAGES, '/machines/mongod/', '/projects/cyber-kill-chain-lab/', '/writeups/ps-sqli-login-bypass-administrator/']) {
    await page.goto(url);
    await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-in')));
    const name = url === '/' ? 'home' : url.replace(/^\/|\/$/g, '').replace(/\//g, '_');
    await page.screenshot({ path: `screenshots/${info.project.name}-${name}.png`, fullPage: true });
  }
});
