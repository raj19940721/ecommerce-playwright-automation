import { test, expect } from "../fixtures/test-fixtures";
import users from "../test-data/users.json";

test.describe("Data-Driven Login Tests", () => {
  for (const user of users) {
    test(`Login: ${user.scenario}`, async ({ loginPage, page }) => {
      await loginPage.navigateToLoginPage();

      await loginPage.login(user.username, user.password);

      if (user.expectedResult === "success") {
        await expect(page).toHaveURL(/inventory.html/);
      } else {
        await expect(loginPage.errorMessage).toBeVisible();

        await expect(loginPage.errorMessage).toContainText(user.expectedError!);
      }
    });
  }
});
