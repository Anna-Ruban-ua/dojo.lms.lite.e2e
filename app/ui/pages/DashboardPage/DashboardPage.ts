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
}
