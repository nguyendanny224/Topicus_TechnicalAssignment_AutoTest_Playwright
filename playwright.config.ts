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
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  // Screenshot baselines are platform specific and only committed for local runs.
  ignoreSnapshots: !!process.env.CI,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['allure-playwright', { resultsDir: 'reports/allure-results' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://demoqa.com',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'api', testMatch: 'api/**/*.spec.ts' },
    { name: 'chromium', testIgnore: 'api/**', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', testIgnore: ['api/**', 'visual/**'], use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testIgnore: ['api/**', 'visual/**'], use: { ...devices['Desktop Safari'] } },
  ],
});
