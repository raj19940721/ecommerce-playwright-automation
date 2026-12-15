
import { Page } from '@playwright/test';

export const createKeyboardPage = (page: Page) => {
  const inputField = page.locator('#target');
  const result = page.locator('#result');

  const navigateToKeyboardPage = async () => {
    await page.goto('https://the-internet.herokuapp.com/key_presses');
  };

  const pressKey = async (key: string) => {
    await inputField.press(key);
  };

  const enterText = async (value: string) => {
    await inputField.fill(value);
  };

  return {
    inputField,
    result,
    navigateToKeyboardPage,
    pressKey,
    enterText,
  };
};
