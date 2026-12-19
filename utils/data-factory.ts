import { randomUUID } from "node:crypto";

export interface ProductTestPayload {
  title: string;
  price: number;
  category: string;
}

export function createProductTestData(): ProductTestPayload {
  const uniqueId = randomUUID();

  return {
    title: `Playwright Product ${uniqueId}`,
    price: 499,
    category: "beauty",
  };
}
