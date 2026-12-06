import { defineConfig } from '@playwright/test';
import { prepareAuthFixture } from './tests/auth-fixture.mjs';

const privateDirectory = prepareAuthFixture();

export default defineConfig({
  testDir: './tests/e2e',
  workers: 1,
  globalTeardown: './tests/auth-teardown.mjs',
  webServer: [
    {
      command: 'npm run dev -- 8094',
      port: 8094,
      timeout: 15000,
      env: { PORTFOLIO_PRIVATE_DIR: '' },
      stderr: 'ignore',
    },
    {
      command: 'npm run dev -- 8095',
      port: 8095,
      timeout: 15000,
      env: { PORTFOLIO_PRIVATE_DIR: privateDirectory },
      stderr: 'ignore',
    },
  ],
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL: 'http://127.0.0.1:8094' },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        channel: process.env.CI ? undefined : 'chrome',
      },
    },
    {
      name: 'firefox',
      testMatch: /public\.spec\.js/,
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      testMatch: /public\.spec\.js/,
      use: { browserName: 'webkit' },
    },
  ],
});
