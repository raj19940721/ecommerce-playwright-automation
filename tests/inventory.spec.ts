import { test, expect } from "../fixtures/test-fixtures";

test.describe("Inventory Tests", () => {
  test("Verify inventory products", async ({ loggedInInventoryPage }) => {
    await expect(loggedInInventoryPage.pageHeading).toBeVisible();

    await expect(loggedInInventoryPage.productItems).toHaveCount(6);
  });

  test("Verify sorting products by price low to high", async ({
    loggedInInventoryPage,
  }) => {
    await loggedInInventoryPage.sortProducts("lohi");

    await expect(loggedInInventoryPage.productNames.first()).toHaveText(
      "Sauce Labs Onesie",
    );
  });

  test("Verify adding backpack to cart", async ({ loggedInInventoryPage }) => {
    await loggedInInventoryPage.addProductToCart("Sauce Labs Backpack");

    await expect(loggedInInventoryPage.cartBadge).toHaveText("1");
  });

  test("Verify removing backpack from cart", async ({
    loggedInInventoryPage,
  }) => {
    await loggedInInventoryPage.addProductToCart("Sauce Labs Backpack");

    await loggedInInventoryPage.removeProductFromCart("Sauce Labs Backpack");

    await expect(loggedInInventoryPage.cartBadge).toBeHidden();
  });

  test("Sort products by price high to low", async ({
    loggedInInventoryPage,
  }) => {
    await loggedInInventoryPage.sortProducts("hilo");

    await expect(loggedInInventoryPage.sortDropdown).toHaveValue("hilo");

    await expect(loggedInInventoryPage.getFirstProductName()).resolves.toBe(
      "Sauce Labs Fleece Jacket",
    );

    await expect(loggedInInventoryPage.getLastProductName()).resolves.toBe(
      "Sauce Labs Onesie",
    );
  });

  test("Sort products by name Z to A", async ({ loggedInInventoryPage }) => {
    await loggedInInventoryPage.sortProducts("za");

    await expect(loggedInInventoryPage.sortDropdown).toHaveValue("za");

    await expect(loggedInInventoryPage.getFirstProductName()).resolves.toBe(
      "Test.allTheThings() T-Shirt (Red)",
    );
  });
});
