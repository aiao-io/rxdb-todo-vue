import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4173';

export default defineConfig({
  testDir: 'tests',
  use: { ...devices['Desktop Chrome'], baseURL: url, trace: 'retain-on-failure' },
  // 测的是 `npm run build` 的产物，不是开发服务器；端口被占时直接失败，不借用别的服务。
  webServer: { command: 'npm run preview', url }
});
