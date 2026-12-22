import { type Course } from '@data';
import { CourseFormComponent } from '../../components';
import { BasePage } from '../BasePage';
import { AdminCoursesPageLocators } from './AdminCoursesPageLocators';

export class AdminCoursesPage extends BasePage {
  readonly url = '/admin/courses';
  readonly locators: AdminCoursesPageLocators = new AdminCoursesPageLocators(
    this.page,
  );
  readonly newCourseForm = new CourseFormComponent(this.locators.newCourseForm);

  async createCourse(course: Course) {
    await this.newCourseForm.fill(course);
    await this.newCourseForm.submit();
  }
}
