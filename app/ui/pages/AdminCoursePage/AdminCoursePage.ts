import { type Course } from '@data';
import { CourseFormComponent } from '../../components';
import { BasePage } from '../BasePage';
import { AdminCoursePageLocators } from './AdminCoursePageLocators';

export class AdminCoursePage extends BasePage {
  readonly url = '/admin/courses';
  readonly locators: AdminCoursePageLocators = new AdminCoursePageLocators(
    this.page,
  );
  readonly settingsForm = new CourseFormComponent(this.locators.settingsForm);

  async openCourse(courseId: string) {
    await this.page.goto(`${this.url}/${courseId}`);
  }

  async updateCourse(course: Course) {
    await this.settingsForm.fill(course);
    await this.settingsForm.submit();
  }

  async deleteCourse() {
    await this.locators.deleteButton.click();
  }
}
