import { type Chapter } from '@data';
import { BasePage } from '../BasePage';
import { AdminChapterPageLocators } from './AdminChapterPageLocators';

export class AdminChapterPage extends BasePage {
  readonly url = '/admin/courses';
  readonly locators: AdminChapterPageLocators = new AdminChapterPageLocators(
    this.page,
  );

  async openChapter(courseId: string, chapterId: string) {
    await this.page.goto(`${this.url}/${courseId}/chapters/${chapterId}`);
  }

  async updateChapter(chapter: Chapter) {
    await this.locators.titleInput.fill(chapter.title);
    await this.locators.notesInput.fill(chapter.notes);
    await this.locators.videoUrlInput.fill(chapter.video_url);
    await this.locators.homeworkInput.fill(chapter.homework);
    await this.locators.publishedCheckbox.setChecked(chapter.published);
    await this.locators.saveButton.click();
  }
}
