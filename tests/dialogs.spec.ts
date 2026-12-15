
import { test, expect } from '../fixtures/test-fixtures';
import { createDialogsPage } from '../pages/dialogs.page';

test.describe('JavaScript Dialog Tests', () => {
  test('Handle JavaScript alert', async ({ page }) => {
    const dialogsPage = createDialogsPage(page);

    await dialogsPage.navigateToDialogsPage();

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('I am a JS Alert');
      await dialog.accept();
    });

    await dialogsPage.triggerAlert();

    await expect(dialogsPage.result).toHaveText(
      'You successfully clicked an alert'
    );
  });

  test('Accept JavaScript confirm dialog', async ({ page }) => {
    const dialogsPage = createDialogsPage(page);

    await dialogsPage.navigateToDialogsPage();

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('I am a JS Confirm');
      await dialog.accept();
    });

    await dialogsPage.triggerConfirm();

    await expect(dialogsPage.result).toHaveText(
      'You clicked: Ok'
    );
  });

  test('Dismiss JavaScript confirm dialog', async ({ page }) => {
    const dialogsPage = createDialogsPage(page);

    await dialogsPage.navigateToDialogsPage();

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      await dialog.dismiss();
    });

    await dialogsPage.triggerConfirm();

    await expect(dialogsPage.result).toHaveText(
      'You clicked: Cancel'
    );
  });

  test('Enter text in JavaScript prompt dialog', async ({ page }) => {
    const dialogsPage = createDialogsPage(page);

    await dialogsPage.navigateToDialogsPage();

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('prompt');
      expect(dialog.message()).toBe('I am a JS prompt');
      await dialog.accept('Raj');
    });

    await dialogsPage.triggerPrompt();

    await expect(dialogsPage.result).toHaveText(
      'You entered: Raj'
    );
  });
});
