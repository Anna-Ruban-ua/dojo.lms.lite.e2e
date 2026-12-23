import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class AdminChapterPageLocators extends BaseLocator {
  readonly chapterHeader: Locator = this.page.getByRole('heading', {
    level: 1,
  });
  readonly chapterForm: Locator = this.page.locator('form').filter({
    has: this.page.getByRole('button', { name: 'Зберегти розділ' }),
  });
  readonly deleteButton: Locator = this.page.getByRole('button', {
    name: 'Видалити розділ',
  });
}
