import { defineConfig } from '@playwright/test';

// the service worker exists only in the production build, so offline checks need their own server and folder
export default defineConfig({
  testDir: 'e2e-prod',
  retries: process.env.CI ? 2 : 0,
  use: { baseURL: 'http://localhost:4401', trace: 'on-first-retry' },
  webServer: {
    command: 'pnpm build && node scripts/serve-dist.mjs 4401',
    url: 'http://localhost:4401',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
