import "dotenv/config";
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const testEnv = process.env.TEST_ENV ?? "qa";

const environmentURLs = {
  dev: process.env.API_BASE_URL_DEV,
  qa: process.env.API_BASE_URL_QA,
};

const apiBaseURL = environmentURLs[testEnv as keyof typeof environmentURLs];

if (!apiBaseURL) {
  throw new Error(`API URL is not configured for environment: ${testEnv}`);
}

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  retries: process.env.CI ? 2 : 0,

  reporter: "html",

  use: {
    headless: true,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    baseURL: apiBaseURL,
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.CI ? {} : { channel: "chrome" }),
      },
    },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
      },
    },
    {
      name: "webkit",
      use: {
        ...devices["Desktop Safari"],
      },
    },
  ],
});
