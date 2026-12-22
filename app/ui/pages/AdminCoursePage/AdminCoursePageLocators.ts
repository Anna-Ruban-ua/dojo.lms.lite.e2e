import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class AdminCoursePageLocators extends BaseLocator {
  readonly courseHeader: Locator = this.page.getByRole('heading', { level: 1 });
  readonly settingsForm: Locator = this.page.locator('form').filter({
    has: this.page.getByRole('button', { name: 'Зберегти курс' }),
  });
  readonly deleteButton: Locator = this.page.getByRole('button', {
    name: 'Видалити курс',
  });
}
