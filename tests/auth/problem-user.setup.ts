import { test, expect } from "@playwright/test";

test("Authenticate problem user and save session", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("problem_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({
    path: "playwright/.auth/problem-user.json",
  });

  console.log("Problem user authentication state saved!");
});
