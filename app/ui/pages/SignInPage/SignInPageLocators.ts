import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export const SignInMessage = {
  wrongCredentials: 'Неправильний email або пароль',
} as const;

export class SignInPageLocators extends BaseLocator {
  readonly signInHeader: Locator = this.page.getByRole('heading', {
    name: 'Увійти до навчання',
  });
  readonly emailInput: Locator = this.page.getByLabel('Email');
  readonly passwordInput: Locator = this.page.getByLabel('Пароль');
  readonly submitButton: Locator = this.page.getByRole('button', {
    name: 'Увійти',
  });
  readonly errorMessage: Locator = this.page.locator('form').getByRole('alert');
}
