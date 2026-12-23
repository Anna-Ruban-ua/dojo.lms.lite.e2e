import { BaseComponent } from '../BaseComponent';
import { CodeExerciseComponentLocators } from './CodeExerciseComponentLocators';

export class CodeExerciseComponent extends BaseComponent {
  readonly locators = new CodeExerciseComponentLocators(this.root);

  async fillCode(code: string) {
    await this.locators.codeInput.fill(code);
  }

  async runTests() {
    await this.locators.runButton.click();
  }

  async submitCode(code: string) {
    await this.fillCode(code);
    await this.runTests();
  }
}
