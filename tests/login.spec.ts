import { test, expect } from '../fixtures/test-fixtures';

test.describe('Login Tests', () => {

  test('Verify successful login', async ({ loginPage, page }) => {
    await loginPage.navigateToLoginPage();

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Verify invalid login', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();

    await loginPage.login('invalid_user', 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });
});