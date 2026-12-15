import { defineConfig } from '@playwright/test';

// Tidspunkter i testene er dansk tid, også når GitHubs maskine kører i UTC.
process.env.TZ = 'Europe/Copenhagen';

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 };

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'line',
  use: {
    baseURL: 'http://localhost:4173/',
    locale: 'da-DK',
    timezoneId: 'Europe/Copenhagen',
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
    ...phone,
  },
  projects: [
    { name: 'lys', use: { colorScheme: 'light' }, testIgnore: /\.unit\.spec/ },
    { name: 'mørk', use: { colorScheme: 'dark' }, testIgnore: /\.unit\.spec/ },
    { name: 'logik', testMatch: /\.unit\.spec/ },
  ],
  webServer: { command: 'npm run preview', port: 4173, reuseExistingServer: !process.env.CI },
});
