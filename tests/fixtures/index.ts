import { mergeTests, expect } from '@playwright/test';
import { test as pagesTest } from './pagesFixtures';
import { test as apiTest } from './apiFixtures';
import { test as authTest } from './authFixtures';
import { test as rolePagesTest } from './rolePagesFixtures';
import { test as consoleTest } from './consoleFixtures';

export const test = mergeTests(
  pagesTest,
  apiTest,
  authTest,
  rolePagesTest,
  consoleTest,
);
export { expect };
