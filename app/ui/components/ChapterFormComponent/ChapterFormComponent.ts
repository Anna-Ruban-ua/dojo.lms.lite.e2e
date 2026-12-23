import { type Chapter } from '@data';
import { BaseComponent } from '../BaseComponent';
import { ChapterFormComponentLocators } from './ChapterFormComponentLocators';

export class ChapterFormComponent extends BaseComponent {
  readonly locators = new ChapterFormComponentLocators(this.root);

  async fill(chapter: Chapter) {
    await this.locators.titleInput.fill(chapter.title);
    await this.locators.notesInput.fill(chapter.notes);
    await this.locators.videoUrlInput.fill(chapter.video_url);
    await this.locators.homeworkInput.fill(chapter.homework);
    await this.locators.publishedCheckbox.setChecked(chapter.published);
  }

  async submit() {
    await this.locators.submitButton.click();
  }
}
