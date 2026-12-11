import { test, expect } from '@playwright/test';

test('Verify SauceDemo homepage', async ({ page }) => {

  // Navigate to application
  await page.goto('https://www.saucedemo.com/');

  // Verify page title
  await expect(page).toHaveTitle(/Swag Labs/);

  // Verify username field
  await expect(
    page.getByPlaceholder('Username')
  ).toBeVisible();

  // Verify password field
  await expect(
    page.getByPlaceholder('Password')
  ).toBeVisible();

  // Verify login button
  await expect(
    page.getByRole('button', { name: 'Login' })
  ).toBeVisible();

});

test('Verify invalid login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('invalid_user');
  await page.getByPlaceholder('Password').fill('wrong_password');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.locator('[data-test="error"]')
  ).toBeVisible();

  await expect(
    page.locator('[data-test="error"]')
  ).toContainText('Username and password do not match');
});