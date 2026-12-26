import { test, expect } from '@fixtures';
import { SignInMessage } from '@texts';
import { protectedPageRows } from './sign-in.data';

test.describe('Sign-in', { tag: '@auth' }, () => {
  test(
    '[E2E-0201] Registered user signs in and sees dashboard',
    { tag: '@sign-in' },
    async ({ page, signInPage, dashboardPage, student }) => {
      await signInPage.open();

      const responsePromise = page.waitForResponse(
        (res) =>
          new URL(res.url()).pathname === '/api/auth/sign-in' &&
          res.request().method() === 'POST',
      );

      await signInPage.login(student);

      const response = await responsePromise;
      expect(response.status(), 'sign-in API should return 200').toBe(200);

      await dashboardPage.expectGreeting(student.name);
    },
  );

  test(
    '[E2E-0202] Sign in with wrong password shows error',
    { tag: '@sign-in' },
    async ({ page, signInPage, student }) => {
      await signInPage.open();

      const responsePromise = page.waitForResponse(
        (res) =>
          new URL(res.url()).pathname === '/api/auth/sign-in' &&
          res.request().method() === 'POST',
      );

      await signInPage.login({
        email: student.email,
        password: `${student.password}-wrong`,
      });

      const response = await responsePromise;
      expect(response.status(), 'sign-in API should return 401').toBe(401);

      await expect(signInPage.locators.errorMessage).toHaveText(
        SignInMessage.wrongCredentials,
      );
    },
  );

  test(
    '[E2E-0203] Session persists after page reload',
    { tag: '@sign-in' },
    async ({ page, context, signInPage, dashboardPage, student }) => {
      await signInPage.open();
      await signInPage.login(student);
      await dashboardPage.expectOpened();

      const sessionCookie = (await context.cookies()).find(
        (cookie) => cookie.name === 'dojo_session',
      );
      expect(
        sessionCookie,
        'dojo_session cookie should be set and httpOnly',
      ).toMatchObject({ httpOnly: true });

      await page.reload();

      await dashboardPage.expectGreeting(student.name);
    },
  );

  test(
    '[E2E-0204] Signed out user is redirected to sign-in',
    { tag: '@sign-in' },
    async ({ signInPage, dashboardPage, student }) => {
      await signInPage.open();
      await signInPage.login(student);
      await dashboardPage.expectOpened();

      await dashboardPage.header.signOut();

      await signInPage.expectOpened();

      await dashboardPage.open();

      await signInPage.expectOpened();
    },
  );

  for (const row of protectedPageRows) {
    test(
      `[${row.testId}] ${row.path} redirects guest to sign-in`,
      { tag: '@sign-in' },
      async ({ page, signInPage }) => {
        await page.goto(row.path);

        await signInPage.expectOpened();
      },
    );
  }
});
