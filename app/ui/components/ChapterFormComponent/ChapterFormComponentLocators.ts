import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export class ChapterFormComponentLocators extends BaseComponent {
  readonly titleInput: Locator = this.root.getByLabel('Назва розділу');
  readonly notesInput: Locator = this.root.getByLabel('Конспект (Markdown)');
  readonly videoUrlInput: Locator = this.root.getByLabel('Посилання на відео');
  readonly homeworkInput: Locator = this.root.getByLabel(
    'Домашнє завдання (Markdown)',
  );
  readonly publishedCheckbox: Locator = this.root.getByLabel('Опубліковано');
  readonly submitButton: Locator = this.root.getByRole('button', {
    name: 'Зберегти розділ',
  });
  readonly successMessage: Locator = this.root.getByRole('status');
  readonly errorMessage: Locator = this.root.getByRole('alert');
}
