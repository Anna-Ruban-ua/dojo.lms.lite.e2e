import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export type LessonTab = 'Конспект' | 'Відео' | 'ДЗ' | 'Вправи';

export class LessonTabsComponentLocators extends BaseComponent {
  readonly tabs: Locator = this.root.getByRole('tab');
  readonly selectedTab: Locator = this.root.getByRole('tab', {
    selected: true,
  });

  readonly tab = (name: LessonTab): Locator =>
    this.root.getByRole('tab', { name, exact: true });
}
