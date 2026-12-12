
import { test, expect } from '@playwright/test';
import { createLoginPage } from '../pages/login.page';
import { createInventoryPage } from '../pages/inventory.page';

test.describe('Inventory Tests', () => {

  test.beforeEach(async ({ page }) => {

    const loginPage = createLoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Verify inventory products', async ({ page }) => {

    const inventoryPage = createInventoryPage(page);

    // ASSERTIONS
    await expect(inventoryPage.pageHeading).toBeVisible();

    await expect(inventoryPage.productItems).toHaveCount(6);
  });

  test('Filter inventory products by name', async ({ page }) => {

    const inventoryPage = createInventoryPage(page);
    const matchingProducts = inventoryPage.filterProducts('Sauce Labs Backpack');

    await expect(matchingProducts).toHaveCount(1);
    await expect(matchingProducts).toContainText('Sauce Labs Backpack');
  });

  test('Verify sorting products by price low to high', async ({ page }) => {

    const inventoryPage = createInventoryPage(page);

    // TEST ACTION
    await inventoryPage.sortProducts('lohi');

    // ASSERTION
    await expect(inventoryPage.productNames.first())
      .toHaveText('Sauce Labs Onesie');
  });

  test('Verify adding backpack to cart', async ({ page }) => {

    const inventoryPage = createInventoryPage(page);

    // TEST ACTION
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // ASSERTION
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('Verify removing backpack from cart', async ({ page }) => {

    const inventoryPage = createInventoryPage(page);
    const backpack = inventoryPage.getProductByName('Sauce Labs Backpack');

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeProductFromCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveCount(0);
    await expect(backpack.getByRole('button', { name: 'Add to cart' }))
      .toBeVisible();
  });
});
