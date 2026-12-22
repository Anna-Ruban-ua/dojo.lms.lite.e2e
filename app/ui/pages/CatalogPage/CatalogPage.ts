import { type Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import { CatalogPageLocators } from './CatalogPageLocators';

export class CatalogPage extends BasePage {
  readonly url = '/courses';
  readonly locators: CatalogPageLocators = new CatalogPageLocators(this.page);

  async search(query: string) {
    await this.locators.searchInput.fill(query);
    await this.locators.searchButton.click();
  }

  async filterByCategory(category: string) {
    await this.locators.categorySelect.selectOption(category);
    await this.locators.searchButton.click();
  }

  async reset() {
    await this.locators.resetLink.click();
  }

  courseCardByTitle(title: string): Locator {
    return this.locators.courseCardByTitle(title);
  }
}
