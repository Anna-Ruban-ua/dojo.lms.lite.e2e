import { test as base } from '@playwright/test';
import { AuthController, CourseController, UserController } from '@api';
import { adminUser, createUniqueUser, type UserData } from '@data';
import { env } from '../../app/config/env';

type ApiFixtures = {
  adminApi: {
    auth: AuthController;
    users: UserController;
    courses: CourseController;
  };
};

type TestFixtures = { usersToDelete: string[]; student: UserData };

export const test = base.extend<TestFixtures, ApiFixtures>({
  adminApi: [
    async ({ playwright }, use) => {
      const context = await playwright.request.newContext({
        baseURL: env.BASE_URL,
        extraHTTPHeaders: { Origin: env.BASE_URL },
      });
      const auth = new AuthController(context);
      await auth.signIn(adminUser);

      await use({
        auth,
        users: new UserController(context),
        courses: new CourseController(context),
      });
      await context.dispose();
    },
    { scope: 'worker' },
  ],

  student: async ({ playwright, adminApi }, use) => {
    const context = await playwright.request.newContext({
      baseURL: env.BASE_URL,
      extraHTTPHeaders: { Origin: env.BASE_URL },
    });
    const user = createUniqueUser();
    const { user: created } = await new AuthController(context).signUp(user);

    await context.dispose();

    await use(user);
    await adminApi.users.deleteUser(created.id);
  },

  usersToDelete: async ({ adminApi }, use) => {
    const ids: string[] = [];
    await use(ids);
    for (const id of ids) await adminApi.users.deleteUser(id);
  },
});
