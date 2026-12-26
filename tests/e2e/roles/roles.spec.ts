import { test, expect } from '@fixtures';
import { ApiError } from '@api';
import { studentUser } from '@data';
import { adminMutationRows } from './roles.data';

test.describe('Roles', { tag: '@roles' }, () => {
  test.use({ userToLogin: studentUser });

  test(
    '[E2E-0301] Student does not see admin courses link',
    { tag: '@student' },
    async ({ dashboardPage }) => {
      await dashboardPage.open();

      await expect(dashboardPage.header.locators.signOutButton).toBeVisible();
      await expect(dashboardPage.header.locators.adminCoursesLink).toBeHidden();
    },
  );

  test(
    '[E2E-0302] Student opening admin area is redirected to dashboard',
    { tag: '@student' },
    async ({ page, dashboardPage }) => {
      await page.goto('/admin');

      await expect(page).toHaveURL(dashboardPage.url);
      await expect(dashboardPage.locators.dashboardHeader).toBeVisible();
    },
  );

  for (const row of adminMutationRows) {
    test(
      `[${row.testId}] Student cannot ${row.title} via API`,
      { tag: ['@student', '@api'] },
      async ({ userRequest, publishedCourse }) => {
        const response = await userRequest.fetch(row.path(publishedCourse.id), {
          method: row.method,
          data: row.data,
        });

        expect(response.status(), `${row.title} should be forbidden`).toBe(403);
        expect(await response.json()).toEqual({
          error: ApiError.adminRequired,
        });
      },
    );
  }
});
