import { type Chapter } from '@data';
import { ChapterFormComponent } from '../../components';
import { ConfirmDialog } from '../../modals';
import { BasePage } from '../BasePage';
import { AdminChapterPageLocators } from './AdminChapterPageLocators';

export class AdminChapterPage extends BasePage {
  readonly url = '/admin/courses';
  readonly locators: AdminChapterPageLocators = new AdminChapterPageLocators(
    this.page,
  );
  readonly chapterForm = new ChapterFormComponent(this.locators.chapterForm);
  readonly confirmDialog = new ConfirmDialog(this.page);

  async openChapter(courseId: string, chapterId: string) {
    await this.page.goto(`${this.url}/${courseId}/chapters/${chapterId}`);
  }

  async updateChapter(chapter: Chapter) {
    await this.chapterForm.fill(chapter);
    await this.chapterForm.submit();
  }

  async deleteChapter(): Promise<string> {
    const dialogMessage = this.confirmDialog.acceptNext();
    await this.locators.deleteButton.click();
    return dialogMessage;
  }
}
