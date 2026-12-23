import { type APIRequestContext, test as base } from '@playwright/test';
import { cachedStorageState, type Credentials } from '@utils';
import { env } from '@config';

type AuthFixtures = {
  userToLogin: Credentials | null;
  userRequest: APIRequestContext;
};

export const test = base.extend<AuthFixtures>({
  userToLogin: [null, { option: true }],

  storageState: async ({ userToLogin, playwright }, use) => {
    if (!userToLogin) {
      await use({ cookies: [], origins: [] });
      return;
    }

    await use(await cachedStorageState(playwright.request, userToLogin));
  },

  userRequest: async ({ playwright, storageState }, use) => {
    const context = await playwright.request.newContext({
      baseURL: env.BASE_URL,
      extraHTTPHeaders: { Origin: env.BASE_URL },
      storageState,
    });

    await use(context);
    await context.dispose();
  },
});
