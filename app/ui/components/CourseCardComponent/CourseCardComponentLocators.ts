import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export class CourseCardComponentLocators extends BaseComponent {
  readonly title: Locator = this.root.getByRole('heading', { level: 2 });
  readonly category: Locator = this.root.locator('.badge');
  readonly chaptersCount: Locator = this.root.getByText(/^Розділів:/);
  readonly openLink: Locator = this.root.getByRole('link', {
    name: 'Відкрити →',
  });
}
