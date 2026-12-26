import { BaseComponent } from '../BaseComponent';
import { type LessonTab } from './LessonTabsComponentTexts';
import { LessonTabsComponentLocators } from './LessonTabsComponentLocators';

export class LessonTabsComponent extends BaseComponent {
  readonly locators = new LessonTabsComponentLocators(this.root);

  async open(name: LessonTab) {
    await this.locators.tab(name).click();
  }
}
