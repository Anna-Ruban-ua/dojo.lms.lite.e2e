import { type APIRequestContext, type Page } from '@playwright/test';
import { AuthController, LearningController } from '@api';
import {
  AdminChapterPage,
  AdminCoursePage,
  CatalogPage,
  ChapterPage,
  CoursePage,
  DashboardPage,
} from '@pages';
import { adminUser } from '@data';
import { cachedStorageState } from '@utils';
import { env } from '@config';
import { test as apiTest } from './apiFixtures';

type RolePagesFixtures = {
  studentRequest: APIRequestContext;
  studentApi: { learning: LearningController };
  adminPage: Page;
  studentPage: Page;
  studentPages: {
    catalogPage: CatalogPage;
    coursePage: CoursePage;
    chapterPage: ChapterPage;
    dashboardPage: DashboardPage;
  };
  adminPages: {
    adminCoursePage: AdminCoursePage;
    adminChapterPage: AdminChapterPage;
  };
};

export const test = apiTest.extend<RolePagesFixtures>({
  studentRequest: async ({ playwright, student }, use) => {
    const context = await playwright.request.newContext({
      baseURL: env.BASE_URL,
      extraHTTPHeaders: { Origin: env.BASE_URL },
    });
    await new AuthController(context).signIn(student);

    await use(context);
    await context.dispose();
  },

  studentApi: async ({ studentRequest }, use) => {
    await use({ learning: new LearningController(studentRequest) });
  },

  adminPage: async ({ browser, playwright }, use) => {
    const context = await browser.newContext({
      baseURL: env.BASE_URL,
      storageState: await cachedStorageState(playwright.request, adminUser),
    });

    await use(await context.newPage());
    await context.close();
  },

  studentPage: async ({ browser, studentRequest }, use) => {
    const context = await browser.newContext({
      baseURL: env.BASE_URL,
      storageState: await studentRequest.storageState(),
    });

    await use(await context.newPage());
    await context.close();
  },

  studentPages: async ({ studentPage }, use) => {
    await use({
      catalogPage: new CatalogPage(studentPage),
      coursePage: new CoursePage(studentPage),
      chapterPage: new ChapterPage(studentPage),
      dashboardPage: new DashboardPage(studentPage),
    });
  },

  adminPages: async ({ adminPage }, use) => {
    await use({
      adminCoursePage: new AdminCoursePage(adminPage),
      adminChapterPage: new AdminChapterPage(adminPage),
    });
  },
});
