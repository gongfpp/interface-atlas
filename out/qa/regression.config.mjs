import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: '../../tests', testMatch: '**/*.spec.mjs',
  testIgnore: ['approved-atlas.spec.mjs', 'atlas-pages.spec.mjs', 'atlas-behaviors.spec.mjs'],
  timeout: 30000, workers: 2, retries: 0,
  use: { baseURL: 'http://127.0.0.1:4340', serviceWorkers: 'block', ...devices['Desktop Chrome'] },
  webServer: { command: 'npm run preview -- --outDir out/cloudflare-preview --host 127.0.0.1 --port 4340 --ignore-lock', url: 'http://127.0.0.1:4340', reuseExistingServer: false, timeout: 30000 },
});
