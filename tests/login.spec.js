import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

const username = 'rahulshettyacademy';
const password = 'Learning@830$3mK2';

test.describe('Rahul Shetty Academy Login', () => {
  test('navigates to Rahul Shetty Academy login page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.signInButton).toBeVisible();
  });

  test('signs in to Rahul Shetty Academy login page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/.*shop/);
    const productCards = page.locator('.card');
    await expect(productCards.first()).toBeVisible();
  });
});
