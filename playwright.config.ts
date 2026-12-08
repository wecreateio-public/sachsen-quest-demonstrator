import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  retries: process.env.CI ? 2 : 0,
  use: { baseURL: 'http://localhost:4400', trace: 'on-first-retry' },
  webServer: { command: 'pnpm start', url: 'http://localhost:4400', reuseExistingServer: !process.env.CI },
});
