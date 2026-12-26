import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { HomeworkMessage } from './HomeworkComponentTexts';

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
  readonly acceptedMessage: Locator = this.root.getByText(
    HomeworkMessage.accepted,
  );
}
