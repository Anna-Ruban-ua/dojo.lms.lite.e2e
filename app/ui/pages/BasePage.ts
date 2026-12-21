import { type Page } from '@playwright/test';

export abstract class BasePage {
  abstract readonly url: string;

  constructor(protected readonly page: Page) {}

  async open() {
    await this.page.goto(this.url);
  }
}
