import { expect } from '@playwright/test';
import { CourseCardComponent } from '../../components';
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

  courseCardByTitle(title: string): CourseCardComponent {
    return new CourseCardComponent(this.locators.courseCardByTitle(title));
  }

  async expectOnlyCourse(title: string): Promise<void> {
    await expect(
      this.locators.courseCards,
      `catalog should show only "${title}"`,
    ).toHaveCount(1);
    await expect(this.courseCardByTitle(title).locators.title).toHaveText(
      title,
    );
  }

  async expectNoCourses(): Promise<void> {
    await expect(
      this.locators.courseCards,
      'catalog should be empty',
    ).toHaveCount(0);
    await expect(this.locators.emptyMessage).toHaveText(
      'Курсів не знайдено. Спробуйте інший запит.',
    );
  }
}
