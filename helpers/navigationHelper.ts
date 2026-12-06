//import { type Page } from '@playwright/test';
import {  Page } from '@playwright/test';
export class NavigationHelper {
  constructor(private readonly page: Page) {}

  async goToLogin(): Promise<void> {
    await this.page.goto('/');
  }

  async goToProducts(): Promise<void> {
    await this.page.goto('/inventory.html');
  }
  
  async goToCart(): Promise<void> {
    await this.page.goto('/cart.html');
  }
}
