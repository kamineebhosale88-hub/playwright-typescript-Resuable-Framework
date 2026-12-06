import { type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export class AuthHelper {
  constructor(private readonly page: Page) {}

  async loginAsStandardUser(): Promise<void> {
    const loginPage = new LoginPage(this.page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
  }
}
