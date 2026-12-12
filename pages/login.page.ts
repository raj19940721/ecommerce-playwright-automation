
import { Page } from '@playwright/test';

export const createLoginPage = (page: Page) => {

  // 1. PAGE LOCATORS
  const usernameInput = page.getByPlaceholder('Username');
  const passwordInput = page.getByPlaceholder('Password');

  const loginButton = page.getByRole('button', {
    name: 'Login',
  });

  const errorMessage = page.locator('[data-test="error"]');

  // 2. PAGE ACTIONS
  const navigateToLoginPage = async () => {
    await page.goto('https://www.saucedemo.com/');
  };

  const enterUsername = async (username: string) => {
    await usernameInput.fill(username);
  };

  const enterPassword = async (password: string) => {
    await passwordInput.fill(password);
  };

  const clickLogin = async () => {
    await loginButton.click();
  };

  const login = async (username: string, password: string) => {
    await enterUsername(username);
    await enterPassword(password);
    await clickLogin();
  };

  // 3. RETURN REUSABLE METHODS AND LOCATORS
  return {
    usernameInput,
    passwordInput,
    loginButton,
    errorMessage,
    navigateToLoginPage,
    enterUsername,
    enterPassword,
    clickLogin,
    login,
  };
};
