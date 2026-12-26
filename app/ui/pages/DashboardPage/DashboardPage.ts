import { expect } from '@playwright/test';
import { DashboardCourseCardComponent } from '../../components';
import { BasePage } from '../BasePage';
import { DashboardPageLocators } from './DashboardPageLocators';

export class DashboardPage extends BasePage {
  readonly url = '/dashboard';
  readonly locators: DashboardPageLocators = new DashboardPageLocators(
    this.page,
  );

  courseCard(title: string): DashboardCourseCardComponent {
    return new DashboardCourseCardComponent(
      this.locators.courseCardByTitle(title),
    );
  }

  async expectOpened(): Promise<void> {
    await expect(this.page).toHaveURL(this.url);
    await expect(this.locators.dashboardHeader).toBeVisible();
  }

  async expectGreeting(name: string): Promise<void> {
    await this.expectOpened();
    await expect(this.locators.dashboardGreeting).toContainText(name);
  }
}
