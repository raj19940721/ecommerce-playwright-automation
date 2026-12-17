import "dotenv/config";
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const apiBaseURL = process.env.API_BASE_URL ?? "https://dummyjson.com";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,

  reporter: "html",

  use: {
    channel: "chrome",
    headless: true,
    trace: "on-first-retry",
    baseURL: apiBaseURL,
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
