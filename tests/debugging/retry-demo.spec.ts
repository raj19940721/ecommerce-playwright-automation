import { test, expect } from "@playwright/test";

test("Verify login page with retry configuration", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await expect(page.getByPlaceholder("Username")).toBeVisible();
  await expect(page.getByPlaceholder("Password")).toBeVisible();
});
