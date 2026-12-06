import { test as setup, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { AuthHelper } from '../helpers/AuthHelper';
import { NavigationHelper } from '../helpers/navigationHelper';

const authFile = 'playwright/.auth/state.json';

setup('authenticate with SauceDemo', async ({ page }) => {
  const auth = new AuthHelper(page);
  const navigation = new NavigationHelper(page);

  await auth.loginAsStandardUser();
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

  await mkdir('playwright/.auth', { recursive: true });
  await page.context().storageState({ path: authFile });

  // Example use of the shared navigation helper; keep the saved state after login.
  await navigation.goToProducts();
});
