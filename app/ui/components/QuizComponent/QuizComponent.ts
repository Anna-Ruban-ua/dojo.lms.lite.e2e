import { BaseComponent } from '../BaseComponent';
import { QuizComponentLocators } from './QuizComponentLocators';

export { QuizMessage } from './QuizComponentLocators';

export class QuizComponent extends BaseComponent {
  readonly locators = new QuizComponentLocators(this.root);

  async selectOption(text: string) {
    await this.locators.option(text).check();
  }

  async checkAnswer() {
    await this.locators.checkButton.click();
  }

  async answer(text: string) {
    await this.selectOption(text);
    await this.checkAnswer();
  }
}
