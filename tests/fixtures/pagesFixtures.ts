import { test as base } from '@playwright/test';
import { SignUpPage, DashboardPage } from '@pages';

type PagesFixtures = {
  signUpPage: SignUpPage;
  dashboardPage: DashboardPage;
};

export const test = base.extend<PagesFixtures>({
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});
