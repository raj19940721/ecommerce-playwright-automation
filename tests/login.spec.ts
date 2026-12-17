import { test, expect } from "../fixtures/test-fixtures";
import { testUsers } from "../utils/test-data";

test.describe("Login Tests", () => {
  test("Verify successful login", async ({ loginPage, page }) => {
    await loginPage.navigateToLoginPage();

    await loginPage.login(
      testUsers.standardUser.username,
      testUsers.standardUser.password,
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  test("Verify invalid login", async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();

    await loginPage.login(
      testUsers.invalidUser.username,
      testUsers.invalidUser.password,
    );

    await expect(loginPage.errorMessage).toBeVisible();

    await expect(loginPage.errorMessage).toContainText(
      "Username and password do not match",
    );
  });
});
