import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export class HomeworkReviewComponentLocators extends BaseComponent {
  readonly summary: Locator = this.root.locator('summary');
  readonly decisionSelect: Locator = this.root.getByLabel('Рішення');
  readonly feedbackInput: Locator = this.root.getByLabel('Коментар');
  readonly saveButton: Locator = this.root.getByRole('button', {
    name: 'Зберегти перевірку',
  });
  readonly savedMessage: Locator = this.root.getByRole('status');
  readonly errorMessage: Locator = this.root.getByRole('alert');
}
