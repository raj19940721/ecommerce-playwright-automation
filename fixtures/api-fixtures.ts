import { test as base, expect } from "@playwright/test";
import type { APIRequestContext } from "@playwright/test";
import process from "node:process";

const testEnv = process.env.TEST_ENV ?? "qa";

const apiURLs = {
  dev: process.env.API_BASE_URL_DEV,
  qa: process.env.API_BASE_URL_QA,
};

const apiBaseURL = apiURLs[testEnv as keyof typeof apiURLs];

if (!apiBaseURL) {
  throw new Error(`API URL is not configured for environment: ${testEnv}`);
}

type ApiFixtures = {
  apiRequest: APIRequestContext;
};

export const test = base.extend<ApiFixtures>({
  apiRequest: async ({ playwright }, use) => {
    const apiContext = await playwright.request.newContext({
      baseURL: apiBaseURL,
    });

    try {
      await use(apiContext);
    } finally {
      await apiContext.dispose();
    }
  },
});

export { expect };
