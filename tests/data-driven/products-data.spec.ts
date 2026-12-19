import { test, expect } from "@playwright/test";
import { createProductTestData } from "../../utils/data-factory";

test("Generate unique product test data", async () => {
  const product1 = createProductTestData();
  const product2 = createProductTestData();

  expect(product1.title).not.toBe(product2.title);

  expect(product1.price).toBe(499);
  expect(product1.category).toBe("beauty");
});
