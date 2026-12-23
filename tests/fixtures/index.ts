import { mergeTests, expect } from '@playwright/test';
import { test as pagesTest } from './pagesFixtures';
import { test as apiTest } from './apiFixtures';
import { test as authTest } from './authFixtures';
import { test as rolePagesTest } from './rolePagesFixtures';

export const test = mergeTests(pagesTest, apiTest, authTest, rolePagesTest);
export { expect };
