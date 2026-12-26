import { test, expect } from '@fixtures';
import { FormMessage } from '@components';
import { adminUser, createUniqueUser } from '@data';
import { AdminCourseMessage } from '@pages';

test.describe('Course access', { tag: '@access' }, () => {
  test(
    '[E2E-0601] Student enrols with «Записатися на курс»',
    { tag: '@student' },
    async ({
      studentPages: { coursePage },
      studentPage,
      publishedCourse,
      courseChapters: _courseChapters,
    }) => {
      await coursePage.openCourse(publishedCourse.id);

      const responsePromise = studentPage.waitForResponse(
        (res) =>
          new URL(res.url()).pathname ===
            `/api/courses/${publishedCourse.id}/enroll` &&
          res.request().method() === 'POST',
      );

      await coursePage.enroll();

      const response = await responsePromise;
      expect(response.status(), 'enroll API should return 200').toBe(200);
      await expect(coursePage.locators.goToLearningLink).toBeVisible();
      await expect(coursePage.locators.enrollButton).toBeHidden();
    },
  );

  test(
    '[E2E-0602] Admin adds a student, and the student gets access',
    { tag: ['@admin', '@student'] },
    async ({
      studentPages: { coursePage },
      adminPages: { adminCoursePage },
      student,
      publishedCourse,
      courseChapters: _courseChapters,
    }) => {
      await test.step('admin adds the student by email', async () => {
        await adminCoursePage.openCourse(publishedCourse.id);
        await adminCoursePage.addStudent(student.email);

        await expect(adminCoursePage.locators.studentFormSuccess).toHaveText(
          FormMessage.saved,
        );
        await expect(
          adminCoursePage.locators.studentRowByEmail(student.email),
        ).toBeVisible();
        await expect(adminCoursePage.locators.participantsHeader).toHaveText(
          AdminCourseMessage.participants(1),
        );
      });

      await test.step('student can start learning', async () => {
        await coursePage.openCourse(publishedCourse.id);
        await expect(coursePage.locators.goToLearningLink).toBeVisible();
      });
    },
  );

  test.describe('admin', () => {
    test.use({ userToLogin: adminUser });

    test(
      '[E2E-0603] Adding an unknown email shows an error',
      { tag: '@admin' },
      async ({ adminCoursePage, publishedCourse }) => {
        await adminCoursePage.openCourse(publishedCourse.id);
        await adminCoursePage.addStudent(createUniqueUser().email);

        await expect(adminCoursePage.locators.studentFormError).toHaveText(
          AdminCourseMessage.studentNotFound,
        );
        await expect(adminCoursePage.locators.participantsHeader).toHaveText(
          AdminCourseMessage.participants(0),
        );
      },
    );
  });

  test(
    '[E2E-0604] Revoked student is redirected from a lesson to the catalog',
    { tag: ['@admin', '@student'] },
    async ({
      studentPages: { chapterPage, catalogPage },
      adminPages: { adminCoursePage },
      studentPage,
      enrolledStudent,
      publishedCourse,
      courseChapters,
    }) => {
      const [first] = courseChapters;

      await test.step('student has access to the lesson', async () => {
        await chapterPage.openChapter(publishedCourse.id, first.id);
        await chapterPage.expectChapter(first.title);
      });

      await test.step('admin revokes access', async () => {
        await adminCoursePage.openCourse(publishedCourse.id);
        const dialogMessage = await adminCoursePage.revokeStudent(
          enrolledStudent.email,
        );

        expect(dialogMessage).toBe(
          AdminCourseMessage.revokeConfirm(enrolledStudent.email),
        );
        await expect(
          adminCoursePage.locators.studentRowByEmail(enrolledStudent.email),
        ).toHaveCount(0);
      });

      await test.step('lesson redirects to the catalog', async () => {
        await chapterPage.openChapter(publishedCourse.id, first.id);
        await expect(studentPage).toHaveURL(catalogPage.url);
      });
    },
  );
});
