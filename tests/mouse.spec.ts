
import { test, expect } from '../fixtures/test-fixtures';
import { createMousePage } from '../pages/mouse.page';

test.describe('Mouse Interaction Tests', () => {
    test('Verify mouse hover interaction', async ({ page }) => {
        const mousePage = createMousePage(page);

        await mousePage.navigateToMousePage();

        await mousePage.hoverOnFirstFigure();

        await expect(mousePage.firstFigureCaption).toBeVisible();

        await expect(mousePage.firstFigureCaption).toContainText(
            'name: user1'
        );
    });

    test('Verify double click interaction', async ({ page }) => {
        await page.goto('https://demoqa.com/buttons');

        await page.getByRole('button', {
            name: 'Double Click Me',
        }).dblclick();

        await expect(
            page.locator('#doubleClickMessage')
        ).toHaveText('You have done a double click');
    });
});
