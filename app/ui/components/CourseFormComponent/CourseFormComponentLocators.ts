import { type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export class CourseFormComponentLocators extends BaseComponent {
  readonly titleInput: Locator = this.root.getByLabel('Назва курсу');
  readonly descriptionInput: Locator = this.root.getByLabel(
    'Опис курсу (Markdown)',
  );
  readonly categoryInput: Locator = this.root.getByLabel('Категорія');
  readonly publishedCheckbox: Locator = this.root.getByLabel('Опубліковано');
  readonly submitButton: Locator = this.root.getByRole('button');
  readonly successMessage: Locator = this.root.getByRole('status');
  readonly errorMessage: Locator = this.root.getByRole('alert');
}
