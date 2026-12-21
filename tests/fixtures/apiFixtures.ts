import { test as base } from '@playwright/test';
import { AuthController, UserController } from '@api';
import { adminUser } from '@data';
import { env } from '../../app/config/env';

type ApiFixtures = {
  adminApi: { auth: AuthController; users: UserController };
};

export const test = base.extend<object, ApiFixtures>({
  adminApi: [
    async ({ playwright }, use) => {
      const context = await playwright.request.newContext({
        baseURL: env.BASE_URL,
        extraHTTPHeaders: { Origin: env.BASE_URL },
      });
      const auth = new AuthController(context);
      await auth.signIn(adminUser);

      await use({ auth, users: new UserController(context) });
      await context.dispose();
    },
    { scope: 'worker' },
  ],
});
