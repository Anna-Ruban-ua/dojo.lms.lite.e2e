import { mergeTests, expect } from '@playwright/test';
import { test as pagesTest } from './pagesFixtures';
import { test as apiTest } from './apiFixtures';

export const test = mergeTests(pagesTest, apiTest);
export { expect };
