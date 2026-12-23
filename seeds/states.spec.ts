import { test } from '@fixtures';
import { adminUser, studentUser } from '@data';

test.describe('admin', () => {
  test.use({ userToLogin: adminUser, courseOptions: { published: false } });

  test('seed: admin with draft course', async ({
    page,
    adminCoursePage,
    publishedCourse,
  }) => {
    await adminCoursePage.openCourse(publishedCourse.id);
    console.log(`SEED_READY courseId=${publishedCourse.id}`);
    await page.pause();
  });
});

test.describe('student', () => {
  test.use({ userToLogin: studentUser });

  test('seed: student with published course', async ({
    page,
    coursePage,
    publishedCourse,
  }) => {
    await coursePage.openCourse(publishedCourse.id);
    console.log(`SEED_READY courseId=${publishedCourse.id}`);
    await page.pause();
  });
});

test('seed: guest with published course', async ({
  page,
  catalogPage,
  publishedCourse,
}) => {
  await catalogPage.open();
  console.log(`SEED_READY courseId=${publishedCourse.id}`);
  await page.pause();
});
