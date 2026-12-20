import { test, expect } from "@playwright/test";

test("Verify problem user can access inventory", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/inventory.html");

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator(".title")).toHaveText("Products");
});

test("Verify problem user can access shopping cart", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/cart.html");

  await expect(page).toHaveURL(/cart/);
  await expect(page.locator(".title")).toHaveText("Your Cart");
});
