import "dotenv/config";
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const testEnv = process.env.TEST_ENV ?? "qa";

const environmentURLs = {
  dev: {
    api: process.env.API_BASE_URL_DEV,
    ui: process.env.UI_BASE_URL_DEV,
  },
  qa: {
    api: process.env.API_BASE_URL_QA,
    ui: process.env.UI_BASE_URL_QA,
  },
};

const currentEnvironment =
  environmentURLs[testEnv as keyof typeof environmentURLs];

if (!currentEnvironment?.api || !currentEnvironment?.ui) {
  throw new Error(
    `API or UI URL is not configured for environment: ${testEnv}`,
  );
}

const { ui: uiBaseURL } = currentEnvironment;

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
    baseURL: uiBaseURL,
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

    // 5. Standard-user authenticated tests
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

    // 6. Problem-user authentication setup
    {
      name: "problem-user-setup",
      testMatch: /problem-user\.setup\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.CI ? {} : { channel: "chrome" }),
      },
    },

    // 7. Problem-user authenticated tests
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
