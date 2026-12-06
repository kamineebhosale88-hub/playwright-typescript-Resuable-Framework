import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { isAscending, isAlphabeticallySorted } from '../utils/utils';

test.describe('SauceDemo products', () => {
  test('products page is displayed for authenticated user', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await page.goto('/inventory.html');
    await expect(productsPage.title).toBeVisible();
    await expect(productsPage.inventoryItems.first()).toBeVisible();
  });

 test('sort products by name A to Z', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await page.goto('/inventory.html');
    await productsPage.sortBy('az');

    const names = await productsPage.getProductNames();
    expect(isAlphabeticallySorted(names)).toBeTruthy();
  });

  test('sort products by price low to high', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await page.goto('/inventory.html');
    await productsPage.sortBy('lohi');

    const prices = await productsPage.getProductPrices();
    expect(isAscending(prices)).toBeTruthy();
  });

  test('add a product to the cart and verify cart count', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await page.goto('/inventory.html');
    await productsPage.addProductToCart('Sauce Labs Backpack');

    expect(await productsPage.header.getCartCount()).toBe(1);
  });
});
