import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export class DashboardCourseCardComponentLocators extends BaseComponent {
  readonly statusBadge: Locator = this.root.locator('.badge');
  readonly completedChapters: Locator =
    this.root.getByText(/^Завершено розділів:/);
  readonly progressBar: Locator = this.root.getByRole('progressbar');
  readonly percent: Locator = this.root.getByText(/^\d+%$/);
}
