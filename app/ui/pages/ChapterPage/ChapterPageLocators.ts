import { type Locator } from '@playwright/test';
import { LessonTab } from '../../components/LessonTabsComponent/LessonTabsComponentTexts';
import { BaseLocator } from '../BaseLocator';

export class ChapterPageLocators extends BaseLocator {
  readonly chapterHeader: Locator = this.page.getByRole('heading', {
    level: 1,
  });
  readonly currentChapterLink: Locator = this.page
    .getByRole('complementary')
    .locator('[aria-current="page"]');
  readonly markAsReadButton: Locator = this.page.getByRole('button', {
    name: 'Позначити як прочитане',
  });
  readonly readMessage: Locator = this.page.getByText('✓ Конспект прочитано');
  readonly previousChapterLink: Locator = this.page.getByRole('link', {
    name: '← Попередній розділ',
  });
  readonly nextChapterLink: Locator = this.page.getByRole('link', {
    name: 'Наступний розділ →',
  });
  readonly toResultsLink: Locator = this.page.getByRole('link', {
    name: 'До результатів →',
  });
  readonly lessonTabs: Locator = this.page.getByRole('tablist', {
    name: 'Матеріали розділу',
  });

  readonly exerciseCardByTitle = (title: string): Locator =>
    this.page
      .getByRole('tabpanel')
      .getByRole('article')
      .filter({
        has: this.page.getByRole('heading', {
          level: 3,
          name: title,
          exact: true,
        }),
      });
  readonly homeworkPanel: Locator = this.page.getByRole('tabpanel', {
    name: LessonTab.homework,
  });

  readonly courseFileLink = (name: string): Locator =>
    this.page
      .getByRole('complementary')
      .getByRole('link', { name: `${name} ↓`, exact: true });
}
