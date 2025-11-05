// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const path = require('path');
const os = require('os');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: !!process.env.CI ? 2 : 1,
  reporter: [
    ['list'],
    [
      "allure-playwright",

      { 
        outputFolder: path.resolve(__dirname, './allure-results'),
        environmentInfo: {
          os_platform: os.platform(),
          os_release: os.release(),
          os_version: os.version(),
          node_version: process.version,
        },
      },
  ],],
  
  timeout: 240000,
  expect: {
    timeout: 20000,
    toMatchSnapshot: { maxDiffPixelRatio: 0.1 },
  },
  use: {
    tsconfig: './tsconfig.json',
    slowMo: 800,
    trace: 'retain-on-failure',
    headless: true,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    actionTimeout: 20000,
    navigationTimeout: 120000,
    timeout: 240000,
    browserName: 'chromium',
    launchOptions: {
      slowMo: 800,
      args: [
        '--disable-gpu',
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
      ],
    },
  },
  outputDir: path.resolve(__dirname, './test-results/screenshots'),
projects: [

  {
    name: 'dev',
    testMatch: '**/e2e/**/*.{spec,test}.ts',
    use: { baseURL: 'https://phoenix-dev.datamicron.com/' }
  },
  // {
  //   name: 'prod',
  //   testMatch: '**/e2e/**/*.spec.ts',
  //   use: { baseURL: 'https://phoenix.datamicron.com/' }
  // }
  
]

});
