import fs from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

if (fs.existsSync('.env')) {
  process.loadEnvFile('.env');
}

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  globalSetup: './scripts/global-setup.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  // demoqa serves its assets slowly, so limit parallel load and allow long page loads.
  workers: process.env.CI ? 1 : 2,
  // Screenshot baselines are platform specific and only committed for local runs.
  ignoreSnapshots: !!process.env.CI,
  // A missing baseline must fail: otherwise a retry would pass against the file the first attempt wrote.
  updateSnapshots: 'none',
  timeout: 180_000,
  // Stop before the 60 minute CI job limit, so the report can still be uploaded.
  globalTimeout: process.env.CI ? 45 * 60_000 : 0,
  expect: { timeout: 30_000 },
  reporter: [['list'], ['allure-playwright', { resultsDir: 'reports/allure-results' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://demoqa.com',
    actionTimeout: 60_000,
    navigationTimeout: 120_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'api', testDir: './tests/api' },
    { name: 'chromium', testIgnore: '**/tests/api/**', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', testIgnore: ['**/tests/api/**', '**/tests/visual/**'], use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testIgnore: ['**/tests/api/**', '**/tests/visual/**'], use: { ...devices['Desktop Safari'] } },
  ],
});
