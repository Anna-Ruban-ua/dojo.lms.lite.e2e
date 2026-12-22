import { test as base } from '@playwright/test';
import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { AuthController } from '@api';
import { type UserData } from '@data';
import { env } from '../../app/config/env';

type UserToLogin = Pick<UserData, 'email' | 'password'>;

type AuthOptions = {
  userToLogin: UserToLogin | null;
};

export const test = base.extend<AuthOptions>({
  userToLogin: [null, { option: true }],

  storageState: async ({ userToLogin, playwright }, use) => {
    if (!userToLogin) {
      await use({ cookies: [], origins: [] });
      return;
    }

    const path = `.auth/${userToLogin.email}.json`;
    const context = await playwright.request.newContext({
      baseURL: env.BASE_URL,
      extraHTTPHeaders: { Origin: env.BASE_URL },
      storageState: existsSync(path) ? path : undefined,
    });

    const check = await context.get('/dashboard', { maxRedirects: 0 });
    if (check.status() !== 200) {
      await new AuthController(context).signIn(userToLogin);
      mkdirSync('.auth', { recursive: true });
      writeFileSync(
        `${path}.tmp`,
        JSON.stringify(await context.storageState()),
      );
      renameSync(`${path}.tmp`, path);
    }
    await context.dispose();

    await use(path);
  },
});
