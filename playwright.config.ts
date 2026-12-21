import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 0,
  reporter: 'html',
  use: {
    baseURL: 'https://eshop-demo-766125429055.europe-central2.run.app',
    trace: 'on-first-retry',
    ...devices['Desktop Chrome'],
  },
});
