
import { test, expect } from '@playwright/test';

test.describe('Inventory Page Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
      .fill('standard_user');

    await page.getByPlaceholder('Password')
      .fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' })
      .click();

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Verify inventory page and products', async ({ page }) => {
    await expect(
      page.getByText('Products', { exact: true })
    ).toBeVisible();

    const products = page.locator('.inventory_item');

    await expect(products).toHaveCount(6);
  });

  test('Verify product sorting by price low to high', async ({ page }) => {
    const sortDropdown = page.locator(
      '[data-test="product-sort-container"]'
    );

    await sortDropdown.selectOption('lohi');

    const firstProduct = page.locator(
      '.inventory_item_name'
    ).first();

    await expect(firstProduct).toHaveText('Sauce Labs Onesie');
  });

  test('Verify adding product to cart', async ({ page }) => {
    const backpack = page.locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Backpack' });

    await backpack.getByRole('button', {
      name: 'Add to cart'
    }).click();

    await expect(
      page.locator('[data-test="shopping-cart-badge"]')
    ).toHaveText('1');
  });

});
