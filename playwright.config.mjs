import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.ATLAS_TEST_PORT || 4337);
const origin = 'http://127.0.0.1:' + port;

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  timeout: 30_000,
  retries: 0,
  workers: 2,
  use: {
    serviceWorkers: 'block',
    baseURL: origin,
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port ' + port + ' --ignore-lock',
    url: origin,
    reuseExistingServer: false,
    timeout: 60_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
