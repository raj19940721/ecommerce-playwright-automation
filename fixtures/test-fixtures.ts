
import { test as base, expect } from '@playwright/test';

import { createLoginPage } from '../pages/login.page';
import { createInventoryPage } from '../pages/inventory.page';
import { testUsers } from '../utils/test-data';

// 1. Define custom fixture types
type AppFixtures = {
  loginPage: ReturnType<typeof createLoginPage>;
  inventoryPage: ReturnType<typeof createInventoryPage>;
  loggedInInventoryPage: ReturnType<typeof createInventoryPage>;
};

// 2. Extend Playwright's built-in test
export const test = base.extend<AppFixtures>({

  // 3. Login Page fixture
  loginPage: async ({ page }, use) => {
    const login = createLoginPage(page);

    await use(login);
  },

  // 4. Inventory Page fixture
  inventoryPage: async ({ page }, use) => {
    const inventory = createInventoryPage(page);

    await use(inventory);
  },

  // 5. Logged-in Inventory fixture
  loggedInInventoryPage: async ({ page }, use) => {
    const login = createLoginPage(page);

    await login.navigateToLoginPage();
    await login.login(
      testUsers.standardUser.username,
      testUsers.standardUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);

    const inventory = createInventoryPage(page);

    await use(inventory);
  },
});

export { expect };
