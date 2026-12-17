import { Page } from "@playwright/test";

export const createInventoryPage = (page: Page) => {
  // 1. PAGE LOCATORS
  const pageHeading = page.getByText("Products", {
    exact: true,
  });

  const productItems = page.locator(".inventory_item");

  const productNames = page.locator(".inventory_item_name");

  const sortDropdown = page.locator('[data-test="product-sort-container"]');

  const cartBadge = page.locator('[data-test="shopping-cart-badge"]');

  // 2. PAGE ACTIONS
  const sortProducts = async (option: string) => {
    await sortDropdown.selectOption(option);
  };

  const filterProducts = (productName: string) => {
    return productItems.filter({
      has: page.getByText(productName, { exact: true }),
    });
  };

  const getProductByName = (productName: string) => {
    return filterProducts(productName);
  };

  const addProductToCart = async (productName: string) => {
    const product = getProductByName(productName);

    await product
      .getByRole("button", {
        name: "Add to cart",
      })
      .click();
  };

  const removeProductFromCart = async (productName: string) => {
    const product = getProductByName(productName);

    await product
      .getByRole("button", {
        name: "Remove",
      })
      .click();
  };

  const getFirstProductName = async () => {
    return await productNames.first().textContent();
  };

  const getLastProductName = async (): Promise<string | null> => {
    return await productNames.last().textContent();
  };

  // 3. RETURN REUSABLE METHODS AND LOCATORS
  return {
    pageHeading,
    productItems,
    productNames,
    sortDropdown,
    cartBadge,
    sortProducts,
    filterProducts,
    getProductByName,
    addProductToCart,
    removeProductFromCart,
    getFirstProductName,
    getLastProductName,
  };
};
