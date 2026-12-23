import { expect, type Response } from '@playwright/test';
import { BasePage } from '../BasePage';
import { CoursePageLocators } from './CoursePageLocators';

export class CoursePage extends BasePage {
  readonly url = '/courses';
  readonly locators: CoursePageLocators = new CoursePageLocators(this.page);

  async openCourse(courseId: string): Promise<Response | null> {
    return this.page.goto(`${this.url}/${courseId}`);
  }

  async enroll() {
    await this.locators.enrollButton.click();
  }

  async goToLearning() {
    await this.locators.goToLearningLink.click();
  }

  async expectProgram(titles: string[]): Promise<void> {
    await expect(
      this.locators.programChapters,
      `course program should have ${titles.length} chapters`,
    ).toHaveCount(titles.length);
    await expect(this.locators.programChapters).toContainText(titles);
  }
}
