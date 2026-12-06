import { defineConfig } from '@playwright/test';

const port = 4174;
const basePath = '/react-ordering-kiosk/';
const baseURL = `http://127.0.0.1:${port}${basePath}`;

export default defineConfig({
  testDir: './test',
  use: { baseURL, browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: {
    command: `npm run build -- --base=${basePath} && npm run preview -- --base=${basePath} --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: false
  }
});
