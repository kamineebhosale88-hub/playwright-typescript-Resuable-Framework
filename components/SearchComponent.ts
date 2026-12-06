import { type Locator, type Page } from '@playwright/test';

/**
 * SauceDemo does not currently provide a product search field.
 * This component is a reusable example for applications that do have search.
 * It can be used later if the application under test adds a search feature.
 */
export class SearchComponent {
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.searchInput = page.getByRole('searchbox');
    this.searchButton = page.getByRole('button', { name: /search/i });
  }

  async searchFor(searchTerm: string): Promise<void> {
    await this.searchInput.fill(searchTerm);
    if (await this.searchButton.count()) {
      await this.searchButton.click();
    } else {
      await this.searchInput.press('Enter');
    }
  }
}
