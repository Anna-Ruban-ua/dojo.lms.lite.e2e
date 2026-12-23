import { BaseComponent } from '../BaseComponent';
import { HomeworkComponentLocators } from './HomeworkComponentLocators';

export {
  HomeworkMessage,
  HomeworkStatusLabel,
} from './HomeworkComponentLocators';

export class HomeworkComponent extends BaseComponent {
  readonly locators = new HomeworkComponentLocators(this.root);

  async submit(content: string) {
    await this.locators.answerInput.fill(content);
    await this.locators.submitButton.click();
  }

  async resubmit(content: string) {
    await this.locators.answerInput.fill(content);
    await this.locators.resubmitButton.click();
  }
}
