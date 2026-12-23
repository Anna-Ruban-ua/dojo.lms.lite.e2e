import { type Page } from '@playwright/test';
import { AuthController } from '@api';
import { adminUser } from '@data';
import { cachedStorageState } from '@utils';
import { env } from '@config';
import { test as apiTest } from './apiFixtures';

type RolePagesFixtures = {
  adminPage: Page;
  studentPage: Page;
};

export const test = apiTest.extend<RolePagesFixtures>({
  adminPage: async ({ browser, playwright }, use) => {
    const context = await browser.newContext({
      baseURL: env.BASE_URL,
      storageState: await cachedStorageState(playwright.request, adminUser),
    });

    await use(await context.newPage());
    await context.close();
  },

  studentPage: async ({ browser, playwright, student }, use) => {
    const api = await playwright.request.newContext({
      baseURL: env.BASE_URL,
      extraHTTPHeaders: { Origin: env.BASE_URL },
    });
    await new AuthController(api).signIn(student);
    const storageState = await api.storageState();
    await api.dispose();

    const context = await browser.newContext({
      baseURL: env.BASE_URL,
      storageState,
    });

    await use(await context.newPage());
    await context.close();
  },
});
