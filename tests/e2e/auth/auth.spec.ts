import { test, expect } from '@fixtures';
import { createUniqueUser } from '@data';
import { SignInMessage, SignUpMessage } from '@pages';
import { invalidSignUpRows, protectedPageRows } from './auth.data';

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
        SignUpMessage.emailTaken,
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

      await expect(dashboardPage.locators.dashboardHeader).toBeVisible();
      await expect(dashboardPage.locators.dashboardGreeting).toContainText(
        student.name,
      );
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
      await expect(dashboardPage.locators.dashboardHeader).toBeVisible();

      const sessionCookie = (await context.cookies()).find(
        (cookie) => cookie.name === 'dojo_session',
      );
      expect(
        sessionCookie,
        'dojo_session cookie should be set and httpOnly',
      ).toMatchObject({ httpOnly: true });

      await page.reload();

      await expect(dashboardPage.locators.dashboardHeader).toBeVisible();
      await expect(dashboardPage.locators.dashboardGreeting).toContainText(
        student.name,
      );
    },
  );

  test(
    '[E2E-0204] Signed out user is redirected to sign-in',
    { tag: '@sign-in' },
    async ({ page, signInPage, dashboardPage, student }) => {
      await signInPage.open();
      await signInPage.login(student);
      await expect(dashboardPage.locators.dashboardHeader).toBeVisible();

      await dashboardPage.header.signOut();

      await expect(page).toHaveURL(signInPage.url);
      await expect(signInPage.locators.signInHeader).toBeVisible();

      await dashboardPage.open();

      await expect(page).toHaveURL(signInPage.url);
      await expect(signInPage.locators.signInHeader).toBeVisible();
    },
  );

  for (const row of protectedPageRows) {
    test(
      `[${row.testId}] ${row.path} redirects guest to sign-in`,
      { tag: '@sign-in' },
      async ({ page, signInPage }) => {
        await page.goto(row.path);

        await expect(page).toHaveURL(signInPage.url);
        await expect(signInPage.locators.signInHeader).toBeVisible();
      },
    );
  }
});
