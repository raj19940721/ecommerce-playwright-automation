import { Product, ProductsResponse } from "../types/product.types";

export const isProduct = (data: unknown): data is Product => {
  if (typeof data !== "object" || data === null) {
    return false;
  }

  const product = data as Record<string, unknown>;

  return (
    typeof product.id === "number" &&
    typeof product.title === "string" &&
    typeof product.description === "string" &&
    typeof product.category === "string" &&
    typeof product.price === "number"
  );
};

export const isProductsResponse = (data: unknown): data is ProductsResponse => {
  if (typeof data !== "object" || data === null) {
    return false;
  }

  const response = data as Record<string, unknown>;

  return (
    Array.isArray(response.products) &&
    response.products.every(isProduct) &&
    typeof response.total === "number" &&
    typeof response.skip === "number" &&
    typeof response.limit === "number"
  );
};
