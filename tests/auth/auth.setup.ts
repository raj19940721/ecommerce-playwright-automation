import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/.auth/user.json";

setup("Authenticate user and save session", async ({ page }) => {
  // Open login page
  await page.goto("https://www.saucedemo.com/");

  // Login with valid credentials
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  // Verify successful login
  await expect(page).toHaveURL(/inventory.html/);

  // Save authenticated browser state
  await page.context().storageState({ path: authFile });

  console.log("Authentication state saved successfully!");
});
