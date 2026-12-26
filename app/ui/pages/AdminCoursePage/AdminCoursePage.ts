import { type Course, type FileData, type HomeworkReview } from '@data';
import { CourseFormComponent, HomeworkReviewComponent } from '../../components';
import { ConfirmDialog } from '../../modals';
import { BasePage } from '../BasePage';
import { AdminCoursePageLocators } from './AdminCoursePageLocators';

export {
  AdminCourseMessage,
  AttachmentMessage,
} from './AdminCoursePageLocators';

export class AdminCoursePage extends BasePage {
  readonly url = '/admin/courses';
  readonly locators: AdminCoursePageLocators = new AdminCoursePageLocators(
    this.page,
  );
  readonly settingsForm = new CourseFormComponent(this.locators.settingsForm);
  readonly confirmDialog = new ConfirmDialog(this.page);

  async openCourse(courseId: string) {
    await this.page.goto(`${this.url}/${courseId}`);
  }

  async updateCourse(course: Course) {
    await this.settingsForm.fill(course);
    await this.settingsForm.submit();
  }

  async deleteCourse(): Promise<string> {
    const dialogMessage = this.confirmDialog.acceptNext();
    await this.locators.deleteButton.click();
    return dialogMessage;
  }

  async cancelDeleteCourse(): Promise<string> {
    const dialogMessage = this.confirmDialog.dismissNext();
    await this.locators.deleteButton.click();
    return dialogMessage;
  }

  async moveChapterUp(title: string) {
    await this.locators.moveUpButton(title).click();
  }

  async moveChapterDown(title: string) {
    await this.locators.moveDownButton(title).click();
  }

  async addStudent(email: string) {
    await this.locators.studentEmailInput.fill(email);
    await this.locators.addStudentButton.click();
  }

  async revokeStudent(email: string): Promise<string> {
    const dialogMessage = this.confirmDialog.acceptNext();
    await this.locators.revokeButton(email).click();
    return dialogMessage;
  }

  homeworkReview(email: string, chapterTitle: string): HomeworkReviewComponent {
    return new HomeworkReviewComponent(
      this.locators.submission(email, chapterTitle),
    );
  }

  async reviewHomework(
    email: string,
    chapterTitle: string,
    review: HomeworkReview,
  ) {
    const homeworkReview = this.homeworkReview(email, chapterTitle);
    await homeworkReview.open();
    await homeworkReview.review(review);
  }

  async uploadFile(file: FileData) {
    await this.locators.fileInput.setInputFiles(file);
    await this.locators.uploadButton.click();
  }
}
