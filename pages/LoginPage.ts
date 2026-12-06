import {  Locator,  Page } from '@playwright/test';
//import { type Locator, type Page } from '@playwright/test';

import { CommonActions } from '../helpers/commonActions';

export class LoginPage {
  private readonly actions: CommonActions;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.actions = new CommonActions(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async navigate(): Promise<void> {
    await this.actions.navigate('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.actions.fill(this.usernameInput,username);
    await this.actions.fill(this.passwordInput,password);
    await this.actions.click(this.loginButton);
  }
}
