
import { Page } from '@playwright/test';

export const createWindowsPage = (page: Page) => {
  const clickHereLink = page.getByText('Click Here', {
    exact: true,
  });

  const navigateToWindowsPage = async () => {
    await page.goto('https://the-internet.herokuapp.com/windows');
  };

  const openNewWindow = async () => {
    await clickHereLink.click();
  };

  return {
    clickHereLink,
    navigateToWindowsPage,
    openNewWindow,
  };
};
