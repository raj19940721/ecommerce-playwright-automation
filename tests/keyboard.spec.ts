
import { test, expect } from '../fixtures/test-fixtures';
import { createKeyboardPage } from '../pages/keyboard.page';

test.describe('Keyboard Interaction Tests', () => {
    test('Verify character key interaction', async ({ page }) => {
        const keyboardPage = createKeyboardPage(page);

        await keyboardPage.navigateToKeyboardPage();

        await keyboardPage.pressKey('A');

        await expect(keyboardPage.result).toHaveText(
            'You entered: A'
        );
    });

    test('Verify Escape key interaction', async ({ page }) => {
        const keyboardPage = createKeyboardPage(page);

        await keyboardPage.navigateToKeyboardPage();

        await keyboardPage.pressKey('Escape');

        await expect(keyboardPage.result).toHaveText(
            'You entered: ESCAPE'
        );
    });

    test('Verify text entry in input field', async ({ page }) => {
        const keyboardPage = createKeyboardPage(page);

        await keyboardPage.navigateToKeyboardPage();

        await keyboardPage.enterText('Playwright TypeScript');

        await expect(keyboardPage.inputField).toHaveValue(
            'Playwright TypeScript'
        );
    });
});
