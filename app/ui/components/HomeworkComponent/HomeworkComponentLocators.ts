import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export const HomeworkStatusLabel = {
  pending: 'Очікує перевірки',
  revision: 'Потрібне доопрацювання',
  accepted: 'Зараховано',
} as const;

export const HomeworkMessage = {
  accepted: '✓ Домашнє завдання зараховано',
} as const;

export class HomeworkComponentLocators extends BaseComponent {
  readonly status: Locator = this.root.getByRole('strong');
  readonly feedback: Locator = this.root
    .locator('.panel')
    .getByRole('paragraph');
  readonly answerInput: Locator = this.root.getByLabel(
    'Відповідь або посилання',
  );
  readonly submitButton: Locator = this.root.getByRole('button', {
    name: 'Надіслати роботу',
  });
  readonly resubmitButton: Locator = this.root.getByRole('button', {
    name: 'Надіслати повторно',
  });
  readonly savedMessage: Locator = this.root.getByRole('status');
  readonly errorMessage: Locator = this.root.getByRole('alert');
  readonly acceptedMessage: Locator = this.root.getByText(
    HomeworkMessage.accepted,
  );
}
