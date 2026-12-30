import { defineConfig, devices } from '@playwright/test';
const phone = { viewport: { width: 390, height: 700 } };
// The reference pictures are made where the app is built: npm run look.
export default defineConfig({
  testDir: 'tests', testMatch: '*.spec.mjs', timeout: 90_000, fullyParallel: true, retries: 0,
  reporter: [['list']],
  snapshotPathTemplate: 'tests/look/{arg}{ext}',
  expect: { toHaveScreenshot: { animations: 'disabled', maxDiffPixelRatio: 0.02 } },
  use: { baseURL: 'http://localhost:8123', serviceWorkers: 'block' },
  webServer: { command: 'python3 -m http.server 8123', port: 8123, reuseExistingServer: true, stderr: 'ignore', stdout: 'ignore' },
  // Chrome only: the owner's decision, 27 December 2026.
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...phone, launchOptions: { args: ['--autoplay-policy=user-gesture-required', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] } } }
  ]
});
