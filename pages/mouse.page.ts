
import { Page } from '@playwright/test';

export const createMousePage = (page: Page) => {
  const firstFigure = page.locator('.figure').first();
  const firstFigureCaption = firstFigure.locator('.figcaption');

  const navigateToMousePage = async () => {
    await page.goto('https://the-internet.herokuapp.com/hovers');
  };

  const hoverOnFirstFigure = async () => {
    await firstFigure.hover();
  };

  const doubleClickElement = async (selector: string) => {
    await page.locator(selector).dblclick();
  };

  return {
    firstFigure,
    firstFigureCaption,
    navigateToMousePage,
    hoverOnFirstFigure,
    doubleClickElement,
  };
};
