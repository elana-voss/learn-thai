import { defineConfig, devices } from '@playwright/test';
const phone = { viewport: { width: 390, height: 700 } };
// The reference pictures are made on GitHub (commit message with [new look]). Text looks slightly different elsewhere.
export default defineConfig({
  testDir: 'tests', testMatch: '*.spec.mjs', timeout: 90_000, fullyParallel: true, retries: 0,
  reporter: [['list']],
  snapshotPathTemplate: 'tests/look/{arg}{ext}',
  expect: { toHaveScreenshot: { animations: 'disabled', maxDiffPixelRatio: process.env.CI ? 0.002 : 0.02 } },
  use: { baseURL: 'http://localhost:8123' },
  webServer: { command: 'python3 -m http.server 8123', port: 8123, reuseExistingServer: true, stderr: 'ignore', stdout: 'ignore' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...phone, launchOptions: { args: ['--autoplay-policy=user-gesture-required', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] } } },
    { name: 'firefox', testMatch: 'lesson.spec.mjs', use: { ...devices['Desktop Firefox'], ...phone } },
    { name: 'webkit', testMatch: 'lesson.spec.mjs', use: { ...devices['Desktop Safari'], ...phone } }
  ]
});
