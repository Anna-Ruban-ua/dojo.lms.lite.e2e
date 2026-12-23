import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class DashboardPageLocators extends BaseLocator {
  readonly dashboardHeader: Locator = this.page.getByRole('heading', {
    name: 'Моє навчання',
  });
  readonly dashboardGreeting: Locator = this.page.getByText(/Вітаємо/);

  readonly courseCardByTitle = (title: string): Locator =>
    this.page.getByRole('article').filter({
      has: this.page.getByRole('heading', {
        level: 2,
        name: title,
        exact: true,
      }),
    });
}
