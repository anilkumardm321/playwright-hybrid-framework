// @ts-check
import { defineConfig, devices ,expect} from '@playwright/test';

const config=({
  testDir: './tests',
  timeout: 10000,
  expect: {
    timeout: 5000
  },
  use: {
    trace: 'on-first-retry',
    browserName: 'chromium',
    headless: false,
    
    
  },
  reporter:'html',
});
module.exports = config;