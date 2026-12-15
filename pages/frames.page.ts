
import { Page } from '@playwright/test';

export const createFramesPage = (page: Page) => {
  const frameOne = page.frameLocator('#frame1');

  const frameOneHeading = frameOne.locator('#sampleHeading');

  const navigateToFramesPage = async () => {
    await page.goto('https://demoqa.com/frames');
  };

  const getFrameOneHeading = async (): Promise<string | null> => {
    return await frameOneHeading.textContent();
  };

  return {
    frameOne,
    frameOneHeading,
    navigateToFramesPage,
    getFrameOneHeading,
  };
};
