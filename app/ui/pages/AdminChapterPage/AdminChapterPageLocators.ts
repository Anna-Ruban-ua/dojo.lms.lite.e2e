import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class AdminChapterPageLocators extends BaseLocator {
  readonly chapterForm: Locator = this.page.locator('form').filter({
    has: this.page.getByRole('button', { name: 'Зберегти розділ' }),
  });
  readonly titleInput: Locator = this.chapterForm.getByLabel('Назва розділу');
  readonly notesInput: Locator = this.chapterForm.getByLabel(
    'Конспект (Markdown)',
  );
  readonly videoUrlInput: Locator =
    this.chapterForm.getByLabel('Посилання на відео');
  readonly homeworkInput: Locator = this.chapterForm.getByLabel(
    'Домашнє завдання (Markdown)',
  );
  readonly publishedCheckbox: Locator =
    this.chapterForm.getByLabel('Опубліковано');
  readonly saveButton: Locator = this.chapterForm.getByRole('button', {
    name: 'Зберегти розділ',
  });
  readonly savedMessage: Locator = this.chapterForm.getByRole('status');
}
