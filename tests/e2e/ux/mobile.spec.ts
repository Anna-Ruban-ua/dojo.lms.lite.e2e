import { devices } from '@playwright/test';
import { test } from '@fixtures';

test.use({ ...devices['Pixel 7'] });

test.describe('Mobile', { tag: '@ux' }, () => {
  test(
    '[E2E-1301] Student signs in on a phone using only the keyboard',
    { tag: '@student' },
    async ({ signInPage, dashboardPage, student }) => {
      await signInPage.open();
      await signInPage.loginWithKeyboard(student);

      await dashboardPage.expectOpened();
    },
  );
});
