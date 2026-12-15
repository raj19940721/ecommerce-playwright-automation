
import { test, expect } from '../fixtures/test-fixtures';
import { createWindowsPage } from '../pages/windows.page';

test.describe('Multiple Windows Tests', () => {
  test('Open a new tab using browser context', async ({
    page,
    context,
  }) => {
    const windowsPage = createWindowsPage(page);

    await windowsPage.navigateToWindowsPage();

    const newPagePromise = context.waitForEvent('page');

    await windowsPage.openNewWindow();

    const newPage = await newPagePromise;

    await expect(newPage.locator('h3')).toHaveText('New Window');
    await expect(newPage).toHaveURL(/\/windows\/new$/);

    await newPage.close();
  });

  test('Open a popup using the current page', async ({ page }) => {
    const windowsPage = createWindowsPage(page);

    await windowsPage.navigateToWindowsPage();

    const popupPromise = page.waitForEvent('popup');

    await windowsPage.openNewWindow();

    const popup = await popupPromise;

    await expect(popup.locator('h3')).toHaveText('New Window');
    await expect(popup).toHaveURL(/\/windows\/new$/);

    await popup.close();
  });
});
