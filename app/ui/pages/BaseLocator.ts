import { type Page } from '@playwright/test';

export abstract class BaseLocator {
  constructor(protected readonly page: Page) {}
}
