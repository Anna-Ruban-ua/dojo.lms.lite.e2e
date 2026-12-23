import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export const QuizMessage = {
  correct: '✓ Правильно!',
  wrong: 'Відповідь неправильна. Спробуйте ще раз.',
} as const;

export class QuizComponentLocators extends BaseComponent {
  readonly doneBadge: Locator = this.root.getByText('✓ Виконано');
  readonly checkButton: Locator = this.root.getByRole('button', {
    name: 'Перевірити відповідь',
  });
  readonly result: Locator = this.root.getByRole('status');
  readonly error: Locator = this.root.getByRole('alert');

  readonly option = (text: string): Locator =>
    this.root.getByRole('radio', { name: text, exact: true });
}
