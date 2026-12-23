import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export const LessonTab = {
  notes: 'Конспект',
  video: 'Відео',
  homework: 'ДЗ',
  exercises: 'Вправи',
} as const;

export type LessonTab = (typeof LessonTab)[keyof typeof LessonTab];

export class LessonTabsComponentLocators extends BaseComponent {
  readonly tab = (name: LessonTab): Locator =>
    this.root.getByRole('tab', { name, exact: true });
}
