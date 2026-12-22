import { defineConfig, devices } from '@playwright/test';
import { env } from './app/config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // LMS hashes at most 2 passwords at once and answers 429 to the rest,
  // so more workers make sign-up/sign-in tests flaky
  workers: process.env.CI ? 1 : 2,

  reporter: [
    ['list', { printSteps: true }],
    ['html', { open: 'never' }],
    ...(process.env.CI ? [['github'] as const] : []),
  ],

  use: {
    baseURL: env.BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer: {
    command: 'node scripts/e2e-server.mjs',
    cwd: '../dojo.lms.lite',
    url: 'http://127.0.0.1:3106/api/health',
    reuseExistingServer: true,
    timeout: 30000,
  },
});
