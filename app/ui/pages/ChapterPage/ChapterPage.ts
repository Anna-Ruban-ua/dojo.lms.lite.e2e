import { expect, type Response } from '@playwright/test';
import { BasePage } from '../BasePage';
import { ChapterPageLocators } from './ChapterPageLocators';

export class ChapterPage extends BasePage {
  readonly url = '/learn';
  readonly locators: ChapterPageLocators = new ChapterPageLocators(this.page);

  async openChapter(
    courseId: string,
    chapterId: string,
  ): Promise<Response | null> {
    return this.page.goto(`${this.url}/${courseId}/${chapterId}`);
  }

  async nextChapter() {
    await this.locators.nextChapterLink.click();
  }

  async previousChapter() {
    await this.locators.previousChapterLink.click();
  }

  async markAsRead() {
    await this.locators.markAsReadButton.click();
  }

  async expectChapter(title: string): Promise<void> {
    await expect(this.locators.chapterHeader).toHaveText(title);
    await expect(this.locators.currentChapterLink).toContainText(title);
  }
}
