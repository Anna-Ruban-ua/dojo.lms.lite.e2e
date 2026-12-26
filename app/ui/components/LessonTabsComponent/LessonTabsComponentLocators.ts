import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { LessonTab } from './LessonTabsComponentTexts';

export class LessonTabsComponentLocators extends BaseComponent {
  readonly tab = (name: LessonTab): Locator =>
    this.root.getByRole('tab', { name, exact: true });
}
