import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export class CodeExerciseComponentLocators extends BaseComponent {
  readonly title: Locator = this.root.getByRole('heading', { level: 3 });
  readonly doneBadge: Locator = this.root.getByText('✓ Виконано');
  readonly codeInput: Locator = this.root.getByRole('textbox', {
    name: 'JavaScript',
  });
  readonly runButton: Locator = this.root.getByRole('button', {
    name: 'Запустити тести',
  });
  readonly result: Locator = this.root.getByRole('status');
  readonly error: Locator = this.root.getByRole('alert');
}
