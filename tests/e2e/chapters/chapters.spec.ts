import { test, expect } from '@fixtures';
import { adminUser } from '@data';
import { AdminChapterPage, ChapterPage, CoursePage } from '@pages';

test.describe('Chapters', { tag: '@chapters' }, () => {
  test.describe('admin', () => {
    test.use({ userToLogin: adminUser });

    test(
      '[E2E-0501] Moving chapters with arrows changes the course program order',
      { tag: '@admin' },
      async ({
        adminCoursePage,
        coursePage,
        publishedCourse,
        courseChapters,
      }) => {
        const [first, second, third] = courseChapters;

        await test.step('move chapters in admin', async () => {
          await adminCoursePage.openCourse(publishedCourse.id);
          await adminCoursePage.moveChapterDown(first.title);
          await expect(adminCoursePage.locators.chapterLinks).toHaveText([
            second.title,
            first.title,
            third.title,
          ]);

          await adminCoursePage.moveChapterUp(third.title);
          await expect(adminCoursePage.locators.chapterLinks).toHaveText([
            second.title,
            third.title,
            first.title,
          ]);
        });

        await test.step('course program shows the new order', async () => {
          await coursePage.openCourse(publishedCourse.id);
          await coursePage.expectProgram([
            second.title,
            third.title,
            first.title,
          ]);
        });
      },
    );
  });

  test.describe('student', () => {
    test.describe('draft chapter', () => {
      test.use({ chapterOptions: { second: { published: false } } });

      test(
        '[E2E-0502] Draft chapter is hidden from an enrolled student',
        { tag: '@student' },
        async ({
          studentPage,
          enrolledStudent: _enrolledStudent,
          publishedCourse,
          courseChapters,
        }) => {
          const [first, draft, third] = courseChapters;
          const coursePage = new CoursePage(studentPage);
          const chapterPage = new ChapterPage(studentPage);

          await test.step('program skips the draft', async () => {
            await coursePage.openCourse(publishedCourse.id);
            await coursePage.expectProgram([first.title, third.title]);
          });

          await test.step('direct URL of the draft gives 404', async () => {
            const response = await chapterPage.openChapter(
              publishedCourse.id,
              draft.id,
            );
            expect(response?.status(), 'draft chapter page should be 404').toBe(
              404,
            );
          });

          await test.step('navigation skips the draft', async () => {
            await chapterPage.openChapter(publishedCourse.id, first.id);
            await chapterPage.nextChapter();
            await chapterPage.expectChapter(third.title);
          });
        },
      );
    });

    test(
      '[E2E-0503] Student walks through all chapters forward and back',
      { tag: '@student' },
      async ({
        studentPage,
        enrolledStudent: _enrolledStudent,
        publishedCourse,
        courseChapters,
      }) => {
        const coursePage = new CoursePage(studentPage);
        const chapterPage = new ChapterPage(studentPage);
        const [first, ...rest] = courseChapters;

        await coursePage.openCourse(publishedCourse.id);
        await coursePage.goToLearning();
        await chapterPage.expectChapter(first.title);
        await expect(chapterPage.locators.previousChapterLink).toBeHidden();

        await test.step('forward with «Наступний розділ →»', async () => {
          for (const chapter of rest) {
            await chapterPage.nextChapter();
            await chapterPage.expectChapter(chapter.title);
          }
          await expect(chapterPage.locators.nextChapterLink).toBeHidden();
          await expect(chapterPage.locators.toResultsLink).toBeVisible();
        });

        await test.step('back with «← Попередній розділ»', async () => {
          for (const chapter of courseChapters.slice(0, -1).reverse()) {
            await chapterPage.previousChapter();
            await chapterPage.expectChapter(chapter.title);
          }
          await expect(chapterPage.locators.previousChapterLink).toBeHidden();
        });
      },
    );

    test.describe('draft published by admin', () => {
      test.use({ chapterOptions: { second: { published: false } } });

      test(
        '[E2E-0504] Chapter published by admin appears for the enrolled student',
        { tag: ['@admin', '@student'] },
        async ({
          adminPage,
          studentPage,
          enrolledStudent: _enrolledStudent,
          publishedCourse,
          courseChapters,
        }) => {
          const [first, draft, third] = courseChapters;
          const coursePage = new CoursePage(studentPage);
          const adminChapterPage = new AdminChapterPage(adminPage);

          await test.step('student does not see the draft', async () => {
            await coursePage.openCourse(publishedCourse.id);
            await coursePage.expectProgram([first.title, third.title]);
          });

          await test.step('admin publishes the draft', async () => {
            await adminChapterPage.openChapter(publishedCourse.id, draft.id);
            await adminChapterPage.updateChapter({
              ...draft,
              published: true,
            });
            await expect(
              adminChapterPage.chapterForm.locators.successMessage,
            ).toHaveText('Збережено');
          });

          await test.step('student sees the published chapter', async () => {
            await coursePage.openCourse(publishedCourse.id);
            await coursePage.expectProgram([
              first.title,
              draft.title,
              third.title,
            ]);
          });
        },
      );
    });
  });
});
