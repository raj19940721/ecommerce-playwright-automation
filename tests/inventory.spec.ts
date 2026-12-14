
import { test, expect } from '../fixtures/test-fixtures';

test.describe('Inventory Tests', () => {

  test('Verify inventory products', async ({ loggedInInventoryPage }) => {

    await expect(loggedInInventoryPage.pageHeading).toBeVisible();

    await expect(loggedInInventoryPage.productItems).toHaveCount(6);
  });

  test('Verify sorting products by price low to high', async ({ loggedInInventoryPage }) => {

    await loggedInInventoryPage.sortProducts('lohi');

    await expect(loggedInInventoryPage.productNames.first())
      .toHaveText('Sauce Labs Onesie');
  });

  test('Verify adding backpack to cart', async ({ loggedInInventoryPage }) => {

    await loggedInInventoryPage.addProductToCart('Sauce Labs Backpack');

    await expect(loggedInInventoryPage.cartBadge).toHaveText('1');
  });

  test('Verify removing backpack from cart', async ({ loggedInInventoryPage }) => {

    await loggedInInventoryPage.addProductToCart('Sauce Labs Backpack');

    await loggedInInventoryPage.removeProductFromCart('Sauce Labs Backpack');

    await expect(loggedInInventoryPage.cartBadge).toBeHidden();
  });
});
