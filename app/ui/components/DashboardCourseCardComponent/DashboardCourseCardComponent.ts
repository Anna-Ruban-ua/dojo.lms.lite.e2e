import { expect } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import {
  CourseProgressStatus,
  completedChaptersText,
  DashboardCourseCardComponentLocators,
} from './DashboardCourseCardComponentLocators';

export {
  CourseProgressStatus,
  completedChaptersText,
} from './DashboardCourseCardComponentLocators';

type CourseProgress = { completed: number; total: number };

export class DashboardCourseCardComponent extends BaseComponent {
  readonly locators = new DashboardCourseCardComponentLocators(this.root);

  async continueLearning() {
    await this.locators.continueLink.click();
  }

  async expectProgress({ completed, total }: CourseProgress): Promise<void> {
    const percent = Math.round((completed / total) * 100);
    const status =
      completed === total
        ? CourseProgressStatus.completed
        : CourseProgressStatus.inProgress;

    await expect(this.locators.statusBadge).toHaveText(status);
    await expect(this.locators.completedChapters).toHaveText(
      completedChaptersText(completed, total),
    );
    await expect(
      this.locators.progressBar,
      `course progress should be ${percent}%`,
    ).toHaveAttribute('value', String(percent));
    await expect(this.locators.percent).toHaveText(`${percent}%`);
  }
}
