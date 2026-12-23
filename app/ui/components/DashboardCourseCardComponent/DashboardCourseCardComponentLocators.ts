import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export const CourseProgressStatus = {
  completed: 'Завершено',
  inProgress: 'У процесі',
} as const;

export const completedChaptersText = (completed: number, total: number) =>
  `Завершено розділів: ${completed} / ${total}`;

export class DashboardCourseCardComponentLocators extends BaseComponent {
  readonly statusBadge: Locator = this.root.locator('.badge');
  readonly completedChapters: Locator =
    this.root.getByText(/^Завершено розділів:/);
  readonly progressBar: Locator = this.root.getByRole('progressbar');
  readonly percent: Locator = this.root.getByText(/^\d+%$/);
  readonly continueLink: Locator = this.root.getByRole('link', {
    name: 'Продовжити →',
  });
}
