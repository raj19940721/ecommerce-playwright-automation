export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  brand?: string;
  rating?: number;
  stock?: number;
  thumbnail?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductPayload {
  title: string;
  price: number;
  category: string;
}

export interface InvalidProductPayload {
  title?: string;
  price?: number;
  category?: string;
}
