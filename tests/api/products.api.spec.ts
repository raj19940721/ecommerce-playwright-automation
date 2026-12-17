import { test, expect } from "@playwright/test";
import { createProductsApi } from "../../api/products.api";
import { productTestData } from "../../utils/test-data";
import { Product, ProductsResponse } from "../../types/product.types";
import { isProduct, isProductsResponse } from "../../utils/api-validators";

test.describe("Products API Tests", () => {
  test("GET all products successfully", async ({ request }) => {
    const productsApi = createProductsApi(request);
    const response = await productsApi.getAllProducts();

    expect(response.status()).toBe(200);

    const responseBody: unknown = await response.json();

    expect(isProductsResponse(responseBody)).toBe(true);

    if (!isProductsResponse(responseBody)) {
      throw new Error("Invalid products API response structure");
    }

    expect(responseBody.products.length).toBeGreaterThan(0);
    expect(responseBody.total).toBeGreaterThan(0);

    const firstProduct = responseBody.products[0];

    expect(firstProduct.id).toBeTruthy();
    expect(firstProduct.title).toBeTruthy();
    expect(firstProduct.price).toBeGreaterThan(0);
  });

  test("GET product by valid ID", async ({ request }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.getProductById(
      productTestData.validProductId,
    );

    expect(response.status()).toBe(200);

    const responseBody: unknown = await response.json();

    expect(isProduct(responseBody)).toBe(true);

    if (!isProduct(responseBody)) {
      throw new Error("Invalid product API response structure");
    }

    expect(responseBody.id).toBe(productTestData.validProductId);
    expect(responseBody.title).toBeTruthy();
    expect(responseBody.price).toBeGreaterThan(0);
    expect(responseBody.category).toBeTruthy();
  });

  test("GET product with invalid ID", async ({ request }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.getProductById(
      productTestData.invalidProductId,
    );

    expect(response.status()).toBe(404);

    const responseBody = await response.json();

    expect(responseBody.message).toBeTruthy();
  });

  test("Search products by keyword", async ({ request }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.searchProducts(
      productTestData.searchKeyword,
    );

    expect(response.status()).toBe(200);

    const responseBody: ProductsResponse = await response.json();

    expect(responseBody.products).toBeInstanceOf(Array);
    expect(responseBody.products.length).toBeGreaterThan(0);

    const matchingProducts = responseBody.products.filter((product) => {
      const searchableText = [
        product.title,
        product.description,
        product.brand ?? "",
        product.category,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(
        productTestData.searchKeyword.toLowerCase(),
      );
    });

    expect(matchingProducts.length).toBeGreaterThan(0);
  });

  test("POST create a new product", async ({ request }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.createProduct(
      productTestData.newProduct,
    );

    expect(response.status()).toBe(201);

    const responseBody: Product = await response.json();

    expect(responseBody.title).toBe(productTestData.newProduct.title);
    expect(responseBody.price).toBe(productTestData.newProduct.price);
    expect(responseBody.category).toBe(productTestData.newProduct.category);
    expect(responseBody.id).toBeTruthy();
  });

  test("PUT update an existing product", async ({ request }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.updateProduct(
      productTestData.validProductId,
      productTestData.updatedProduct,
    );

    expect(response.status()).toBe(200);

    const responseBody: Product = await response.json();

    expect(responseBody.id).toBe(productTestData.validProductId);
    expect(responseBody.title).toBe(productTestData.updatedProduct.title);
    expect(responseBody.price).toBe(productTestData.updatedProduct.price);
  });

  test("PATCH update product price", async ({ request }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.updateProductPartially(
      productTestData.validProductId,
      {
        price: productTestData.updatedPrice,
      },
    );

    expect(response.status()).toBe(200);

    const responseBody: Product = await response.json();

    expect(responseBody.id).toBe(productTestData.validProductId);
    expect(responseBody.price).toBe(productTestData.updatedPrice);
  });

  test("DELETE an existing product", async ({ request }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.deleteProduct(
      productTestData.validProductId,
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(productTestData.validProductId);
    expect(responseBody.isDeleted).toBe(true);
  });

  test("POST product with missing title - inspect API behavior", async ({
    request,
  }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.createProductWithInvalidData(
      productTestData.invalidProduct,
    );

    const responseBody = await response.json();

    console.log("Status:", response.status());
    console.log("Response body:", responseBody);

    // Confirm the server returned a valid HTTP response.
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(500);
  });

  test("GET products should return JSON content type", async ({ request }) => {
    const productsApi = createProductsApi(request);

    const response = await productsApi.getAllProducts();

    expect(response.status()).toBe(200);

    const headers = response.headers();

    expect(headers["content-type"]).toContain("application/json");
  });
});
