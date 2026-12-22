import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class AdminCoursesPageLocators extends BaseLocator {
  readonly adminCoursesHeader: Locator = this.page.getByRole('heading', {
    name: 'Керування курсами',
    level: 1,
  });
  readonly newCourseForm: Locator = this.page.locator('form').filter({
    has: this.page.getByRole('button', { name: 'Створити курс' }),
  });

  readonly courseRowByTitle = (title: string): Locator =>
    this.page.getByRole('listitem').filter({
      has: this.page.getByRole('link', { name: title, exact: true }),
    });
}
