import { test, expect } from "@playwright/test";

test("Capture screenshot of login page", async ({ page }, testInfo) => {
  await page.goto("https://www.saucedemo.com/");

  // Capture full-page screenshot
  const screenshotPath = testInfo.outputPath("login-page.png");

  await page.screenshot({
    path: screenshotPath,
    fullPage: true,
  });

  console.log("Screenshot saved:", screenshotPath);

  // Verify login page
  await expect(page.getByPlaceholder("Username")).toBeVisible();

  await expect(page.getByPlaceholder("Password")).toBeVisible();
});
