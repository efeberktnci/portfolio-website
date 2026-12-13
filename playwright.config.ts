import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests run against the *built* site (with demo content) so search
 * (Pagefind) and production behaviour are exercised.
 *   npm run test:full    # build:demo + link check + these tests
 * One-time setup: npx playwright install chromium
 * (or set PW_CHANNEL=msedge / chrome to use an installed browser).
 */
const channel = process.env.PW_CHANNEL;
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:4321',
    ...(channel ? { channel } : {}),
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, ...(channel ? { channel } : {}) } },
    { name: 'mobile', use: { ...devices['Pixel 7'], ...(channel ? { channel } : {}) } },
  ],
  webServer: {
    command: '"C:/Program Files/nodejs/node.exe" node_modules/astro/bin/astro.mjs preview --port 4321',
    port: 4321,
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
