import { test, expect } from "@playwright/test";

test.describe("Authenticated E-commerce Tests", () => {
  test("Verify authenticated user can access inventory", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/inventory.html");

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText("Products", { exact: true })).toBeVisible();
  });

  test("Verify authenticated user can access shopping cart", async ({
    page,
  }) => {
    await page.goto("https://www.saucedemo.com/cart.html");

    await expect(page).toHaveURL(/cart.html/);
    await expect(page.getByText("Your Cart", { exact: true })).toBeVisible();
  });
});
