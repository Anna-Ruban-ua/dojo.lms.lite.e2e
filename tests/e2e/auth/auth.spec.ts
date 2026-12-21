import { test, expect } from '@fixtures';
import { createUniqueUser } from '@data';
import { invalidSignUpRows } from './auth.data';

test.describe('Auth', { tag: '@auth' }, () => {
  test(
    '[E2E-0101] Successful user registration with valid data',
    { tag: '@sign-up' },
    async ({ page, signUpPage, dashboardPage, usersToDelete }) => {
      const user = createUniqueUser();
      await signUpPage.open();

      const responsePromise = page.waitForResponse(
        (res) =>
          new URL(res.url()).pathname === '/api/auth/sign-up' &&
          res.request().method() === 'POST',
      );

      await signUpPage.register(user);

      const response = await responsePromise;
      expect(response.status(), 'sign-up API should return 201').toBe(201);
      usersToDelete.push((await response.json()).user.id);

      await expect(dashboardPage.locators.dashboardHeader).toBeVisible();
      await expect(dashboardPage.locators.dashboardGreeting).toContainText(
        user.name,
      );
    },
  );

  test(
    '[E2E-0102] User already exists',
    { tag: '@sign-up' },
    async ({ page, signUpPage, student }) => {
      await signUpPage.open();

      const responsePromise = page.waitForResponse(
        (res) =>
          new URL(res.url()).pathname === '/api/auth/sign-up' &&
          res.request().method() === 'POST',
      );

      await signUpPage.register({
        ...createUniqueUser(),
        email: student.email,
      });
      const response = await responsePromise;
      expect(response.status(), 'sign-up API should return 409').toBe(409);

      await expect(signUpPage.locators.errorMessage).toHaveText(
        'Цей email уже зареєстровано',
      );
    },
  );

  for (const row of invalidSignUpRows) {
    test(
      `[${row.testId}] ${row.title}`,
      { tag: '@sign-up' },
      async ({ signUpPage }) => {
        await signUpPage.open();
        await signUpPage.register({ ...createUniqueUser(), ...row.overrides });

        const failedCheck = await signUpPage.locators[row.field].evaluate(
          (input: HTMLInputElement, reason) => input.validity[reason],
          row.reason,
        );
        expect(failedCheck, `${row.field} should fail with ${row.reason}`).toBe(
          true,
        );
      },
    );
  }
});
