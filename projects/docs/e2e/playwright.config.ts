import { defineConfig, devices } from '@playwright/test';

/** E2E tests of the built documentation site (npm run build:docs first). */
export default defineConfig({
  testDir: '.',
  testMatch: '*.e2e.ts',
  outputDir: '../../../test-results',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: process.env['CI'] ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4310/ngx-mui-material/',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node tools/docs-serve.mjs --port=4310',
    cwd: '../../..',
    url: 'http://localhost:4310/ngx-mui-material/',
    reuseExistingServer: !process.env['CI'],
  },
});
