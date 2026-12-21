import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class DashboardPageLocators extends BaseLocator {
  readonly dashboardHeader: Locator = this.page.getByRole('heading', {
    name: 'Моє навчання',
  });
  readonly dashboardGreeting: Locator = this.page.getByText(/Вітаємо/);
}
