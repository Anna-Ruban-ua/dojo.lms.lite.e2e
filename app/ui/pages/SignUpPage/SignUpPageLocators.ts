import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export const SignUpMessage = {
  emailTaken: 'Цей email уже зареєстровано',
} as const;

export class SignUpPageLocators extends BaseLocator {
  readonly nameInput: Locator = this.page.getByLabel('Ім’я');
  readonly emailInput: Locator = this.page.getByLabel('Email');
  readonly passwordInput: Locator = this.page.getByLabel('Пароль');
  readonly submitButton: Locator = this.page.getByRole('button', {
    name: 'Зареєструватися',
  });
  readonly errorMessage: Locator = this.page.locator('form').getByRole('alert');
}
