import { type Download, expect, type Response } from '@playwright/test';
import {
  CodeExerciseComponent,
  HomeworkComponent,
  LessonTabsComponent,
  QuizComponent,
} from '../../components';
import { BasePage } from '../BasePage';
import { ChapterPageLocators } from './ChapterPageLocators';

export class ChapterPage extends BasePage {
  readonly url = '/learn';
  readonly locators: ChapterPageLocators = new ChapterPageLocators(this.page);
  readonly lessonTabs = new LessonTabsComponent(this.locators.lessonTabs);
  readonly homework = new HomeworkComponent(this.locators.homeworkPanel);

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

  async downloadFile(name: string): Promise<Download> {
    const download = this.page.waitForEvent('download');
    await this.locators.courseFileLink(name).click();
    return download;
  }

  quizByTitle(title: string): QuizComponent {
    return new QuizComponent(this.locators.exerciseCardByTitle(title));
  }

  codeExerciseByTitle(title: string): CodeExerciseComponent {
    return new CodeExerciseComponent(this.locators.exerciseCardByTitle(title));
  }

  async expectChapter(title: string): Promise<void> {
    await expect(this.locators.chapterHeader).toHaveText(title);
    await expect(this.locators.currentChapterLink).toContainText(title);
  }
}
