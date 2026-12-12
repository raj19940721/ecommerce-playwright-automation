
import { test, expect } from '@playwright/test';

test('Verify successful login', async ({ page }) => {
  // Navigate to SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Enter username
  await page.getByPlaceholder('Username').fill('standard_user');

  // Enter password
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Click login
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify successful login
  await expect(page).toHaveURL(/inventory.html/);

  // Verify products heading
  await expect(
    page.getByText('Products', { exact: true })
  ).toBeVisible();
});


test('Verify invalid login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('invalid_user');

  await page.getByPlaceholder('Password').fill('wrong_password');

  await page.getByRole('button', { name: 'Login' }).click();

  const errorMessage = page.locator('[data-test="error"]');

  await expect(errorMessage).toBeVisible();

  await expect(errorMessage).toContainText(
    'Username and password do not match'
  );
});
