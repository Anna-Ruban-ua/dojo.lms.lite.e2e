import { test, expect } from '@fixtures';

test.describe('Network errors', { tag: '@ux' }, () => {
  test(
    '[E2E-1302] Sign-in shows an error when the network request fails',
    { tag: '@guest' },
    async ({ page, signInPage, student }) => {
      await page.route('**/api/auth/sign-in', (route) => route.abort());
      await signInPage.open();

      await signInPage.login(student);

      await expect(signInPage.locators.errorMessage).toBeVisible();
      await expect(page).toHaveURL(signInPage.url);
    },
  );
});
