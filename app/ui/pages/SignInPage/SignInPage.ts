import { BasePage } from '../BasePage';
import { SignInPageLocators } from './SignInPageLocators';

export class SignInPage extends BasePage {
  readonly url = '/sign-in';
  readonly locators: SignInPageLocators = new SignInPageLocators(this.page);

  async login({ email, password }: { email: string; password: string }) {
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
    await this.locators.submitButton.click();
  }
}
