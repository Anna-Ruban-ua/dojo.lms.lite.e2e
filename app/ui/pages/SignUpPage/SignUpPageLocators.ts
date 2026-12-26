import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export class SignUpPageLocators extends BaseLocator {
  readonly nameInput: Locator = this.page.getByLabel('Ім’я');
  readonly emailInput: Locator = this.page.getByLabel('Email');
  readonly passwordInput: Locator = this.page.getByLabel('Пароль');
  readonly submitButton: Locator = this.page.getByRole('button', {
    name: 'Зареєструватися',
  });
  readonly errorMessage: Locator = this.page.locator('form').getByRole('alert');
}
