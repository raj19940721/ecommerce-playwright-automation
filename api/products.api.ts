import { APIRequestContext } from "@playwright/test";
import { ProductPayload, InvalidProductPayload } from "../types/product.types";

export const createProductsApi = (request: APIRequestContext) => {
  const getAllProducts = () => {
    return request.get("/products");
  };

  const getProductById = (id: number) => {
    return request.get(`/products/${id}`);
  };

  const searchProducts = (keyword: string) => {
    return request.get(`/products/search?q=${encodeURIComponent(keyword)}`);
  };

  const createProduct = (product: ProductPayload) => {
    return request.post("/products/add", {
      data: product,
    });
  };

  const updateProduct = (id: number, product: ProductPayload) => {
    return request.put(`/products/${id}`, {
      data: product,
    });
  };

  const updateProductPartially = (
    id: number,
    data: Partial<ProductPayload>,
  ) => {
    return request.patch(`/products/${id}`, {
      data,
    });
  };

  const deleteProduct = (id: number) => {
    return request.delete(`/products/${id}`);
  };

  const createProductWithInvalidData = (product: InvalidProductPayload) => {
    return request.post("/products/add", {
      data: product,
    });
  };

  return {
    getAllProducts,
    getProductById,
    searchProducts,
    createProduct,
    updateProduct,
    updateProductPartially,
    deleteProduct,
    createProductWithInvalidData,
  };
};
