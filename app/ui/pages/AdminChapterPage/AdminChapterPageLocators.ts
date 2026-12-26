import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class AdminChapterPageLocators extends BaseLocator {
  readonly chapterForm: Locator = this.page.locator('form').filter({
    has: this.page.getByRole('button', { name: 'Зберегти розділ' }),
  });
}
