import { BasePage } from '../BasePage';
import { SignUpPageLocators } from './SignUpPageLocators';

export { SignUpMessage } from './SignUpPageLocators';

export class SignUpPage extends BasePage {
  readonly url = '/sign-up';
  readonly locators: SignUpPageLocators = new SignUpPageLocators(this.page);

  async register({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }) {
    await this.locators.nameInput.fill(name);
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
    await this.locators.submitButton.click();
  }
}
