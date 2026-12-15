
import { Page } from '@playwright/test';

export const createDialogsPage = (page: Page) => {
  const jsAlertButton = page.getByRole('button', {
    name: 'Click for JS Alert',
  });

  const jsConfirmButton = page.getByRole('button', {
    name: 'Click for JS Confirm',
  });

  const jsPromptButton = page.getByRole('button', {
    name: 'Click for JS Prompt',
  });

  const result = page.locator('#result');

  const navigateToDialogsPage = async () => {
    await page.goto(
      'https://the-internet.herokuapp.com/javascript_alerts'
    );
  };

  const triggerAlert = async () => {
    await jsAlertButton.click();
  };

  const triggerConfirm = async () => {
    await jsConfirmButton.click();
  };

  const triggerPrompt = async () => {
    await jsPromptButton.click();
  };

  return {
    jsAlertButton,
    jsConfirmButton,
    jsPromptButton,
    result,
    navigateToDialogsPage,
    triggerAlert,
    triggerConfirm,
    triggerPrompt,
  };
};
