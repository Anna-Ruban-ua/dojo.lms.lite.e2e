import { readFile } from 'node:fs/promises';
import { test, expect } from '@fixtures';
import { adminUser, buildTextFile } from '@data';
import { ChapterPage } from '@pages';
import { invalidUploadRows } from './files.data';

test.describe('Course files', { tag: '@files' }, () => {
  test.describe('admin', () => {
    test.use({ userToLogin: adminUser });

    test(
      '[E2E-1101] Admin uploads a file and sees it in course materials',
      { tag: '@admin' },
      async ({ page, adminCoursePage, publishedCourse }) => {
        const file = buildTextFile();
        await adminCoursePage.openCourse(publishedCourse.id);

        const responsePromise = page.waitForResponse(
          (res) =>
            new URL(res.url()).pathname ===
              `/api/courses/${publishedCourse.id}/attachments` &&
            res.request().method() === 'POST',
        );
        await adminCoursePage.uploadFile(file);

        const response = await responsePromise;
        expect(response.status(), 'upload API should return 201').toBe(201);
        await expect(
          adminCoursePage.locators.attachmentLink(file.name),
        ).toBeVisible();
      },
    );

    for (const row of invalidUploadRows) {
      test(
        `[${row.testId}] Upload: ${row.title}`,
        { tag: '@admin' },
        async ({ adminCoursePage, publishedCourse }) => {
          await adminCoursePage.openCourse(publishedCourse.id);
          await adminCoursePage.uploadFile(row.file);

          await expect(adminCoursePage.locators.uploadError).toHaveText(
            row.expected,
          );

          await adminCoursePage.openCourse(publishedCourse.id);
          await expect(
            adminCoursePage.locators.attachmentLinks,
            'course materials should stay empty',
          ).toHaveCount(0);
        },
      );
    }
  });

  test(
    '[E2E-1102] Enrolled student downloads a course file with the same content',
    { tag: '@student' },
    async (
      {
        studentPage,
        enrolledStudent: _enrolledStudent,
        publishedCourse,
        courseChapters,
        courseFile,
      },
      testInfo,
    ) => {
      const chapterPage = new ChapterPage(studentPage);
      const [first] = courseChapters;
      await chapterPage.openChapter(publishedCourse.id, first.id);

      const download = await chapterPage.downloadFile(courseFile.name);
      const path = testInfo.outputPath(download.suggestedFilename());
      await download.saveAs(path);

      expect(download.suggestedFilename()).toBe(courseFile.name);
      expect(await readFile(path)).toEqual(courseFile.buffer);
    },
  );

  test(
    '[E2E-1106] Revoked student gets 403 for a course file',
    { tag: ['@student', '@api'] },
    async ({
      adminApi,
      studentRequest,
      enrolledStudent,
      publishedCourse,
      courseFile,
    }) => {
      const fileUrl = `/api/courses/${publishedCourse.id}/attachments/${courseFile.id}`;

      await test.step('enrolled student can download the file', async () => {
        const response = await studentRequest.get(fileUrl);
        expect(response.status(), 'file API should return 200').toBe(200);
      });

      await test.step('admin revokes access', async () => {
        await adminApi.courses.revokeStudent(
          publishedCourse.id,
          enrolledStudent.email,
        );
      });

      await test.step('revoked student is forbidden', async () => {
        const response = await studentRequest.get(fileUrl);
        expect(response.status(), 'file API should return 403').toBe(403);
      });
    },
  );
});
