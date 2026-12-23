import { BaseComponent } from '../BaseComponent';
import { DashboardCourseCardComponentLocators } from './DashboardCourseCardComponentLocators';

export { CourseProgressStatus } from './DashboardCourseCardComponentLocators';

export class DashboardCourseCardComponent extends BaseComponent {
  readonly locators = new DashboardCourseCardComponentLocators(this.root);

  async continueLearning() {
    await this.locators.continueLink.click();
  }
}
