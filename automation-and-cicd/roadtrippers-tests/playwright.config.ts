import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Directory where the tests are located
  testDir: './tests',
  
  // Run tests in files in parallel
  fullyParallel: true,
  
  // Maximum time one test can run for (60 seconds)
  timeout: 60000,
  
  // Reporter to use. 'html' creates a folder with a visual report
  reporter: 'html',

  use: {
    // Base URL for the application under test
    baseURL: 'https://maps.roadtrippers.com',

    // Collect trace when retrying a failed test
    trace: 'on-first-retry',
    
    // Automatically take a screenshot if a test fails
    screenshot: 'only-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // You can add Firefox or Webkit here in the future
  ],
});