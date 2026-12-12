
import { test, expect } from '@playwright/test';
import { createLoginPage } from '../pages/login.page';

test.describe('Login Tests', () => {

  test('Verify successful login', async ({ page }) => {

    const loginPage = createLoginPage(page);

    // TEST ACTIONS
    await loginPage.navigateToLoginPage();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    // ASSERTIONS
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Verify invalid login', async ({ page }) => {

    const loginPage = createLoginPage(page);

    // TEST ACTIONS
    await loginPage.navigateToLoginPage();

    await loginPage.login(
      'invalid_user',
      'wrong_password'
    );

    // ASSERTIONS
    await expect(loginPage.errorMessage).toBeVisible();

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });
});
