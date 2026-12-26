import { type Chapter } from '@data';
import { ChapterFormComponent } from '../../components';
import { BasePage } from '../BasePage';
import { AdminChapterPageLocators } from './AdminChapterPageLocators';

export class AdminChapterPage extends BasePage {
  readonly url = '/admin/courses';
  readonly locators: AdminChapterPageLocators = new AdminChapterPageLocators(
    this.page,
  );
  readonly chapterForm = new ChapterFormComponent(this.locators.chapterForm);

  async openChapter(courseId: string, chapterId: string) {
    await this.page.goto(`${this.url}/${courseId}/chapters/${chapterId}`);
  }

  async updateChapter(chapter: Chapter) {
    await this.chapterForm.fill(chapter);
    await this.chapterForm.submit();
  }
}
