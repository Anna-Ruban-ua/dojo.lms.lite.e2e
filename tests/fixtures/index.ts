import { mergeTests, expect } from '@playwright/test';
import { test as pagesTest } from './pagesFixtures';
import { test as apiTest } from './apiFixtures';
import { test as authTest } from './authFixtures';

export const test = mergeTests(pagesTest, apiTest, authTest);
export { expect };
