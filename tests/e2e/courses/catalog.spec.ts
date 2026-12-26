import { test, expect } from '@fixtures';
import { faker } from '@faker-js/faker';
import { buildCourse } from '@data';

test.describe('Catalog', { tag: '@courses' }, () => {
  test.describe('draft course', () => {
    test.use({ courseOptions: { published: false } });

    test(
      '[E2E-0402] Draft course is hidden until it is published',
      { tag: '@guest' },
      async ({ adminApi, catalogPage, coursePage, publishedCourse }) => {
        const { id, ...course } = publishedCourse;

        await test.step('draft is not in catalog and gives 404', async () => {
          await catalogPage.open();
          await catalogPage.search(course.title);
          await catalogPage.expectNoCourses();

          const response = await coursePage.openCourse(id);
          expect(response?.status(), 'draft course page should be 404').toBe(
            404,
          );
          await expect(coursePage.locators.notFoundHeader).toBeVisible();
        });

        await adminApi.courses.updateCourse(id, { ...course, published: true });

        await test.step('published course is visible', async () => {
          await catalogPage.open();
          await catalogPage.search(course.title);
          await catalogPage.expectOnlyCourse(course.title);

          const response = await coursePage.openCourse(id);
          expect(
            response?.status(),
            'published course page should be 200',
          ).toBe(200);
          await expect(coursePage.locators.courseHeader).toHaveText(
            course.title,
          );
        });
      },
    );
  });

  test.describe('search and filters', () => {
    test.use({
      courseOptions: { category: `Category ${faker.string.alphanumeric(8)}` },
    });

    test(
      '[E2E-0403] Search by title shows only the matching course',
      { tag: '@guest' },
      async ({ catalogPage, publishedCourse }) => {
        await catalogPage.open();
        await catalogPage.search(publishedCourse.title);

        await catalogPage.expectOnlyCourse(publishedCourse.title);
      },
    );

    test(
      '[E2E-0404] Filter by category shows only courses of that category',
      { tag: '@guest' },
      async ({ catalogPage, publishedCourse }) => {
        await catalogPage.open();
        await catalogPage.filterByCategory(publishedCourse.category);

        await catalogPage.expectOnlyCourse(publishedCourse.title);
        await expect(
          catalogPage.courseCardByTitle(publishedCourse.title).locators
            .category,
        ).toHaveText(publishedCourse.category);
      },
    );

    test(
      '[E2E-0405] Search without matches shows empty state',
      { tag: '@guest' },
      async ({ catalogPage }) => {
        await catalogPage.open();
        await catalogPage.search(
          `no-such-course-${faker.string.alphanumeric(8)}`,
        );

        await catalogPage.expectNoCourses();
      },
    );

    test(
      '[E2E-0406] Reset shows the full catalog again',
      { tag: '@guest' },
      async ({
        page,
        adminApi,
        catalogPage,
        publishedCourse,
        coursesToDelete,
      }) => {
        const otherCourse = buildCourse();
        const { id } = await adminApi.courses.createCourse(otherCourse);
        coursesToDelete.push(id);

        await catalogPage.open();
        await catalogPage.filterByCategory(publishedCourse.category);
        await catalogPage.expectOnlyCourse(publishedCourse.title);

        await catalogPage.reset();

        await expect(page).toHaveURL(catalogPage.url);
        await expect(
          catalogPage.courseCardByTitle(publishedCourse.title).locators.title,
        ).toBeVisible();
        await expect(
          catalogPage.courseCardByTitle(otherCourse.title).locators.title,
        ).toBeVisible();
      },
    );

    test(
      '[E2E-0407] Reset also clears the category filter',
      {
        tag: '@guest',
        annotation: {
          type: 'known defect',
          description:
            'After «Скинути» the course list is reset, but the search box and the category select keep their old values until a reload, so pressing «Знайти» applies the old filter again',
        },
      },
      async ({ page, catalogPage, publishedCourse }) => {
        await catalogPage.open();
        await catalogPage.filterByCategory(publishedCourse.category);
        await catalogPage.reset();
        await expect(page).toHaveURL(catalogPage.url);

        test.fail();
        await expect(catalogPage.locators.categorySelect).toHaveValue('');
      },
    );
  });
});
