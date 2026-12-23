import { type HomeworkReview } from '@data';
import { BaseComponent } from '../BaseComponent';
import { HomeworkReviewComponentLocators } from './HomeworkReviewComponentLocators';

export { ReviewMessage } from './HomeworkReviewComponentLocators';

export class HomeworkReviewComponent extends BaseComponent {
  readonly locators = new HomeworkReviewComponentLocators(this.root);

  async open() {
    await this.locators.summary.click();
  }

  async review({ status, feedback }: HomeworkReview) {
    await this.locators.decisionSelect.selectOption(status);
    await this.locators.feedbackInput.fill(feedback);
    await this.locators.saveButton.click();
  }
}
