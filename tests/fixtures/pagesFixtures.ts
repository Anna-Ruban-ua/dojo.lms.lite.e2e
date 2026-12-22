import { test as base } from '@playwright/test';
import { SignUpPage, SignInPage, DashboardPage } from '@pages';

type PagesFixtures = {
  signUpPage: SignUpPage;
  signInPage: SignInPage;
  dashboardPage: DashboardPage;
};

export const test = base.extend<PagesFixtures>({
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },

  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});
