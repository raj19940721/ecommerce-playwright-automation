
import { Page } from '@playwright/test';

export const createFileDownloadPage = (page: Page) => {
  const downloadLinks = page.locator('.example a');

  const navigateToDownloadPage = async () => {
    await page.goto('https://the-internet.herokuapp.com/download');
  };

  const downloadFirstFile = async () => {
    const downloadPromise = page.waitForEvent('download');

    await downloadLinks.first().click();

    return await downloadPromise;
  };

  return {
    downloadLinks,
    navigateToDownloadPage,
    downloadFirstFile,
  };
};
