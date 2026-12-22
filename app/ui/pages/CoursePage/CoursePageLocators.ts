import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class CoursePageLocators extends BaseLocator {
  readonly courseHeader: Locator = this.page.getByRole('heading', { level: 1 });
  readonly notFoundHeader: Locator = this.page.getByRole('heading', {
    name: 'Сторінку не знайдено',
  });
}
