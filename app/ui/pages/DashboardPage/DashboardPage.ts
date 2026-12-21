import { BasePage } from '../BasePage';
import { DashboardPageLocators } from './DashboardPageLocators';

export class DashboardPage extends BasePage {
  readonly url = '/dashboard';
  readonly locators: DashboardPageLocators = new DashboardPageLocators(
    this.page,
  );
}
