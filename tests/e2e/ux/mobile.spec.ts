import { devices } from '@playwright/test';
import { test, expect } from '@fixtures';

test.use({ ...devices['Pixel 7'] });

test.describe('Mobile', { tag: '@ux' }, () => {
  test(
    '[E2E-1301] Student signs in on a phone using only the keyboard',
    { tag: '@student' },
    async ({ page, signInPage, dashboardPage, student }) => {
      await signInPage.open();
      await signInPage.loginWithKeyboard(student);

      await expect(page).toHaveURL(dashboardPage.url);
      await expect(dashboardPage.locators.dashboardHeader).toBeVisible();
    },
  );
});
