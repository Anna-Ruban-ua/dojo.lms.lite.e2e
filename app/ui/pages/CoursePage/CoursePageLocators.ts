import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class CoursePageLocators extends BaseLocator {
  readonly courseHeader: Locator = this.page.getByRole('heading', { level: 1 });
  readonly notFoundHeader: Locator = this.page.getByRole('heading', {
    name: 'Сторінку не знайдено',
  });
  readonly programChapters: Locator = this.page
    .getByRole('main')
    .getByRole('listitem');
  readonly enrollButton: Locator = this.page.getByRole('button', {
    name: 'Записатися на курс',
  });
  readonly enrolledMessage: Locator = this.page.getByText(
    'Ви записані на курс.',
  );
  readonly goToLearningLink: Locator = this.page.getByRole('link', {
    name: 'Перейти до навчання',
  });
}
