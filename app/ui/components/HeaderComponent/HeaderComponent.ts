import { BaseComponent } from '../BaseComponent';
import { HeaderComponentLocators } from './HeaderComponentLocators';

export class HeaderComponent extends BaseComponent {
  readonly locators = new HeaderComponentLocators(this.root);

  async signOut() {
    await this.locators.signOutButton.click();
  }
}
