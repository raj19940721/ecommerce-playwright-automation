import { test, expect } from "@playwright/test";

test.describe("Network Interception Tests", () => {
  test("Mock products API and display mocked products", async ({ page }) => {
    // Our mock API response
    const mockProducts = {
      products: [
        {
          id: 101,
          title: "Automation Test Backpack",
          price: 49.99,
        },
        {
          id: 102,
          title: "Automation Test Bike Light",
          price: 19.99,
        },
      ],
    };

    // Intercept the products API request
    await page.route("**/products", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify(mockProducts),
      });
    });

    // Create a simple frontend practice page
    await page.setContent(`
      <!DOCTYPE html>
      <html>
        <body>
          <h1>Products</h1>
          <ul id="products"></ul>

          <script>
            async function loadProducts() {
              const response = await fetch(
                'https://dummyjson.com/products'
              );

              const data = await response.json();

              const productList =
                document.querySelector('#products');

              data.products.forEach((product) => {
                const item = document.createElement('li');

                item.textContent =
                  product.title + ' - $' + product.price;

                productList.appendChild(item);
              });
            }

            loadProducts();
          </script>
        </body>
      </html>
    `);

    // Validate mocked products in the UI
    await expect(
      page.getByText("Automation Test Backpack - $49.99"),
    ).toBeVisible();

    await expect(
      page.getByText("Automation Test Bike Light - $19.99"),
    ).toBeVisible();

    // Validate that exactly two products are displayed
    await expect(page.locator("#products li")).toHaveCount(2);
  });

  test("Display empty state when products API returns no products", async ({
    page,
  }) => {
    // Mock empty API response
    const mockResponse = {
      products: [],
    };

    // Intercept products API
    await page.route("**/products", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify(mockResponse),
      });
    });

    // Load practice frontend
    await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body>
        <h1>Products</h1>
        <ul id="products"></ul>

        <script>
          async function loadProducts() {
            const response = await fetch(
              'https://dummyjson.com/products'
            );

            const data = await response.json();

            const productList =
              document.querySelector('#products');

            if (data.products.length === 0) {
              const message = document.createElement('p');
              message.id = 'empty-state';
              message.textContent = 'No products available';

              document.body.appendChild(message);
              return;
            }

            data.products.forEach((product) => {
              const item = document.createElement('li');
              item.textContent = product.title;
              productList.appendChild(item);
            });
          }

          loadProducts();
        </script>
      </body>
    </html>
  `);

    // Validate page heading
    await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();

    // Validate empty state
    await expect(page.getByText("No products available")).toBeVisible();

    // Validate no products are displayed
    await expect(page.locator("#products li")).toHaveCount(0);
  });

  test("Display error message when products API returns 500", async ({
    page,
  }) => {
    // Mock server error response
    await page.route("**/products", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({
          message: "Internal Server Error",
        }),
      });
    });

    // Load practice frontend
    await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body>
        <h1>Products</h1>
        <ul id="products"></ul>

        <script>
          async function loadProducts() {
            try {
              const response = await fetch(
                'https://dummyjson.com/products'
              );

              if (!response.ok) {
                throw new Error('Unable to load products');
              }

              const data = await response.json();

              const productList =
                document.querySelector('#products');

              data.products.forEach((product) => {
                const item = document.createElement('li');
                item.textContent = product.title;
                productList.appendChild(item);
              });
            } catch (error) {
              const message = document.createElement('p');
              message.id = 'error-message';
              message.textContent = error.message;

              document.body.appendChild(message);
            }
          }

          loadProducts();
        </script>
      </body>
    </html>
  `);

    // Validate error message
    await expect(page.getByText("Unable to load products")).toBeVisible();

    // Validate products are not displayed
    await expect(page.locator("#products li")).toHaveCount(0);
  });

  test("Display error when products API network request fails", async ({
    page,
  }) => {
    // Abort the products API request
    await page.route("**/products", async (route) => {
      await route.abort("failed");
    });

    // Load practice frontend
    await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body>
        <h1>Products</h1>
        <ul id="products"></ul>

        <script>
          async function loadProducts() {
            try {
              const response = await fetch(
                'https://dummyjson.com/products'
              );

              if (!response.ok) {
                throw new Error('Unable to load products');
              }

              const data = await response.json();

              const productList =
                document.querySelector('#products');

              data.products.forEach((product) => {
                const item = document.createElement('li');
                item.textContent = product.title;
                productList.appendChild(item);
              });
            } catch (error) {
              const message = document.createElement('p');
              message.id = 'error-message';
              message.textContent = 'Network connection failed';

              document.body.appendChild(message);
            }
          }

          loadProducts();
        </script>
      </body>
    </html>
  `);

    // Validate network error message
    await expect(page.getByText("Network connection failed")).toBeVisible();

    // Verify products are not displayed
    await expect(page.locator("#products li")).toHaveCount(0);
  });

  test("Allow real products API request using route.continue()", async ({
    page,
  }) => {
    let interceptedRequest = false;

    await page.route("**/products", async (route) => {
      const request = route.request();

      expect(request.method()).toBe("GET");

      interceptedRequest = true;

      await route.continue();
    });

    // Wait for the actual API response
    const responsePromise = page.waitForResponse(
      (response) =>
        response.url() === "https://dummyjson.com/products" &&
        response.request().method() === "GET",
    );

    // Load practice frontend
    await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body>
        <h1>Products</h1>
        <ul id="products"></ul>

        <script>
          async function loadProducts() {
            try {
              const response = await fetch(
                'https://dummyjson.com/products'
              );

              if (!response.ok) {
                throw new Error('Unable to load products');
              }

              const data = await response.json();

              const productList =
                document.querySelector('#products');

              data.products.forEach((product) => {
                const item = document.createElement('li');
                item.textContent = product.title;
                productList.appendChild(item);
              });
            } catch (error) {
              document.querySelector('#products').textContent =
                'Unable to load products';
            }
          }

          loadProducts();
        </script>
      </body>
    </html>
  `);

    const response = await responsePromise;

    // Verify actual API response
    expect(response.status()).toBe(200);

    // Verify products are displayed
    await expect(page.locator("#products li").first()).toBeVisible();

    // Verify request interception
    expect(interceptedRequest).toBe(true);
  });

  test("Modify real products API response using route.fetch()", async ({
    page,
  }) => {
    await page.route("**/products", async (route) => {
      // Fetch original backend response
      const response = await route.fetch();

      // Read original JSON response
      const responseBody = await response.json();

      // Modify the first product price
      responseBody.products[0].price = 999;

      // Return modified response to browser
      await route.fulfill({
        response,
        json: responseBody,
      });
    });

    // Load practice frontend
    await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body>
        <h1>Products</h1>
        <ul id="products"></ul>

        <script>
          async function loadProducts() {
            const response = await fetch(
              'https://dummyjson.com/products'
            );

            const data = await response.json();

            const productList =
              document.querySelector('#products');

            data.products.forEach((product) => {
              const item = document.createElement('li');

              item.textContent =
                product.title + ' - $' + product.price;

              productList.appendChild(item);
            });
          }

          loadProducts();
        </script>
      </body>
    </html>
  `);

    // Verify modified price
    await expect(page.getByText(/- \$999/).first()).toBeVisible();

    // Verify products are displayed
    await expect(page.locator("#products li").first()).toBeVisible();
  });

  test("Inspect products API request and response", async ({ page }) => {
    // Capture the API request
    const requestPromise = page.waitForRequest("**/products");

    // Capture the API response
    const responsePromise = page.waitForResponse("**/products");

    // Trigger the API request
    await page.goto("https://dummyjson.com/products");

    const apiRequest = await requestPromise;
    const apiResponse = await responsePromise;

    // Validate request
    expect(apiRequest.method()).toBe("GET");

    // Validate response
    expect(apiResponse.status()).toBe(200);

    const responseBody = await apiResponse.json();

    expect(responseBody.products).toBeInstanceOf(Array);
    expect(responseBody.products.length).toBeGreaterThan(0);
  });
});
