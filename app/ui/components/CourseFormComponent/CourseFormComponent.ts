import { type Course } from '@data';
import { BaseComponent } from '../BaseComponent';
import { CourseFormComponentLocators } from './CourseFormComponentLocators';

export class CourseFormComponent extends BaseComponent {
  readonly locators = new CourseFormComponentLocators(this.root);

  async fill(course: Course) {
    await this.locators.titleInput.fill(course.title);
    await this.locators.descriptionInput.fill(course.description);
    await this.locators.categoryInput.fill(course.category);
    await this.locators.publishedCheckbox.setChecked(course.published);
  }

  async submit() {
    await this.locators.submitButton.click();
  }
}
