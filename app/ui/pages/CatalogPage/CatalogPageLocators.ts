import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class CatalogPageLocators extends BaseLocator {
  readonly catalogHeader: Locator = this.page.getByRole('heading', {
    name: 'Курси',
    level: 1,
  });
  readonly searchInput: Locator = this.page.getByRole('searchbox', {
    name: 'Пошук',
  });
  readonly categorySelect: Locator = this.page.getByLabel('Категорія');
  readonly searchButton: Locator = this.page.getByRole('button', {
    name: 'Знайти',
  });
  readonly resetLink: Locator = this.page.getByRole('link', {
    name: 'Скинути',
  });
  readonly courseCards: Locator = this.page.getByRole('article');
  readonly emptyMessage: Locator = this.page.getByText('Курсів не знайдено');

  readonly courseCardByTitle = (title: string): Locator =>
    this.courseCards.filter({
      has: this.page.getByRole('heading', { name: title, exact: true }),
    });
}
