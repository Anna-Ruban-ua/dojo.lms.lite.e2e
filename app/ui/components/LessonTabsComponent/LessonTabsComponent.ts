import { BaseComponent } from '../BaseComponent';
import {
  type LessonTab,
  LessonTabsComponentLocators,
} from './LessonTabsComponentLocators';

export { LessonTab } from './LessonTabsComponentLocators';

export class LessonTabsComponent extends BaseComponent {
  readonly locators = new LessonTabsComponentLocators(this.root);

  async open(name: LessonTab) {
    await this.locators.tab(name).click();
  }
}
