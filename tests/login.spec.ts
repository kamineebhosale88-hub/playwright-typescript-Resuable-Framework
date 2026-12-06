import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Login tests must start unauthenticated, even though the main project reuses saved auth.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('SauceDemo login', () => {
  test('standard user can log in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('invalid credentials show an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('invalid_user', 'wrong_password');

    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });
});
