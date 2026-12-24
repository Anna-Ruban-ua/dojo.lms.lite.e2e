import { test, expect } from '@fixtures';
import { BrowserMessage } from '@components';
import { createUniqueUser } from '@data';

test.describe('Network errors', { tag: '@ux' }, () => {
  test(
    '[E2E-1302] Sign-in shows an error when the network request fails',
    { tag: '@guest' },
    async ({ page, signInPage }) => {
      await page.route('**/api/auth/sign-in', (route) => route.abort());
      await signInPage.open();

      await signInPage.login(createUniqueUser());

      await expect(signInPage.locators.errorMessage).toHaveText(
        BrowserMessage.fetchFailed,
      );
      await expect(page).toHaveURL(signInPage.url);
    },
  );
});
