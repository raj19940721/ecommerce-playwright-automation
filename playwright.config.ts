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
    // 1. Authentication setup
    {
      name: "setup",
      testMatch: /auth\.setup\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.CI ? {} : { channel: "chrome" }),
      },
    },

    // 2. Normal Chromium tests
    {
      name: "chromium",
      testIgnore: [/auth\.setup\.ts/, /authenticated\/.*\.spec\.ts/],
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.CI ? {} : { channel: "chrome" }),
      },
    },

    // 3. Normal Firefox tests
    {
      name: "firefox",
      testIgnore: [/auth\.setup\.ts/, /authenticated\/.*\.spec\.ts/],
      use: {
        ...devices["Desktop Firefox"],
      },
    },

    // 4. Normal WebKit tests
    {
      name: "webkit",
      testIgnore: [/auth\.setup\.ts/, /authenticated\/.*\.spec\.ts/],
      use: {
        ...devices["Desktop Safari"],
      },
    },

    // 5. Authenticated Chromium tests
    {
      name: "chromium-authenticated",
      testMatch: /authenticated\/.*\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.CI ? {} : { channel: "chrome" }),
        storageState: "playwright/.auth/user.json",
      },
      dependencies: ["setup"],
    },

    {
      name: "problem-user-setup",
      testMatch: /problem-user\.setup\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.CI ? {} : { channel: "chrome" }),
      },
    },
    {
      name: "chromium-problem-user",
      testMatch: /authenticated\/problem-user\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.CI ? {} : { channel: "chrome" }),
        storageState: "playwright/.auth/problem-user.json",
      },
      dependencies: ["problem-user-setup"],
    },
  ],
});
