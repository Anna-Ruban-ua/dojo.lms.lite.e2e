import { test as base } from '@playwright/test';
import {
  SignUpPage,
  SignInPage,
  CatalogPage,
  CoursePage,
  DashboardPage,
  AdminCoursesPage,
  AdminCoursePage,
  ChapterPage,
  AdminChapterPage,
} from '@pages';

type PagesFixtures = {
  signUpPage: SignUpPage;
  signInPage: SignInPage;
  catalogPage: CatalogPage;
  coursePage: CoursePage;
  dashboardPage: DashboardPage;
  adminCoursesPage: AdminCoursesPage;
  adminCoursePage: AdminCoursePage;
  chapterPage: ChapterPage;
  adminChapterPage: AdminChapterPage;
};

export const test = base.extend<PagesFixtures>({
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },

  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },

  catalogPage: async ({ page }, use) => {
    await use(new CatalogPage(page));
  },

  coursePage: async ({ page }, use) => {
    await use(new CoursePage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  adminCoursesPage: async ({ page }, use) => {
    await use(new AdminCoursesPage(page));
  },

  adminCoursePage: async ({ page }, use) => {
    await use(new AdminCoursePage(page));
  },

  chapterPage: async ({ page }, use) => {
    await use(new ChapterPage(page));
  },

  adminChapterPage: async ({ page }, use) => {
    await use(new AdminChapterPage(page));
  },
});
