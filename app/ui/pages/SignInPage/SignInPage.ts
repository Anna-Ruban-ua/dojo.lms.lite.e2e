import { expect } from '@playwright/test';
import { type Credentials } from '../../../utils';
import { BasePage } from '../BasePage';
import { SignInPageLocators } from './SignInPageLocators';

const maxTabsToForm = 20;

export class SignInPage extends BasePage {
  readonly url = '/sign-in';
  readonly locators: SignInPageLocators = new SignInPageLocators(this.page);

  async login({ email, password }: Credentials) {
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
    await this.locators.submitButton.click();
  }

  async loginWithKeyboard({ email, password }: Credentials) {
    await this.focusEmailWithTab();
    await this.page.keyboard.type(email);
    await this.page.keyboard.press('Tab');
    await this.page.keyboard.type(password);
    await this.page.keyboard.press('Enter');
  }

  async expectOpened(): Promise<void> {
    await expect(this.page).toHaveURL(this.url);
    await expect(this.locators.signInHeader).toBeVisible();
  }

  private async focusEmailWithTab() {
    for (let tabs = 0; tabs < maxTabsToForm; tabs++) {
      await this.page.keyboard.press('Tab');
      const focused = await this.locators.emailInput.evaluate(
        (input) => input === document.activeElement,
      );
      if (focused) return;
    }
    throw new Error(
      `email field was not reached with ${maxTabsToForm} Tab presses`,
    );
  }
}
