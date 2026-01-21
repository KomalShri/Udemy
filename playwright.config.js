// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries : 1,
  workers : 1,
  timeout : 30*1000,
  expect:{
    timeout: 5000
  },
  reporter: 'html',
 
  use: {
    browserName: 'chromium',
    headless : false,
    screenshot : 'only-on-failure',
    video : 'retain-on-failure',
    trace : 'retain-on-failure',
    //...devices[]
  },

});

module.exports = config

