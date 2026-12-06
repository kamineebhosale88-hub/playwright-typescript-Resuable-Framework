import {  Locator,  Page } from '@playwright/test';
//import { type Locator, type Page } from '@playwright/test';
export class CommonActions {
  constructor(private readonly page: Page) {}

  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
    console.log('Action:Clicking ELEMENT');
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
      console.log('Action:Enter input ELEMENT');
  }
}
