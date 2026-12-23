import { test, expect } from '@fixtures';
import { buildHomeworkAnswer, sumSolution } from '@data';
import { ChapterPage, DashboardPage } from '@pages';

test.describe('Course progress', { tag: '@progress' }, () => {
  test.describe('chapter blocked only by an exercise', () => {
    test.use({ chapterOptions: { first: { homework: '' } } });

    test(
      '[E2E-1001] Reading all chapters without exercises and homework keeps the course in progress',
      { tag: '@student' },
      async ({
        studentPage,
        enrolledStudent: _enrolledStudent,
        publishedCourse,
        courseChapters,
        chapterQuiz: _chapterQuiz,
      }) => {
        const chapterPage = new ChapterPage(studentPage);
        const dashboardPage = new DashboardPage(studentPage);

        await test.step('mark every chapter as read', async () => {
          for (const chapter of courseChapters) {
            await chapterPage.openChapter(publishedCourse.id, chapter.id);
            await chapterPage.markAsRead();
            await expect(chapterPage.locators.readMessage).toBeVisible();
          }
        });

        await test.step('dashboard shows the course in progress', async () => {
          await dashboardPage.open();
          await dashboardPage
            .courseCard(publishedCourse.title)
            .expectProgress({ completed: 0, total: courseChapters.length });
        });
      },
    );
  });

  test(
    '[E2E-1002] Course is completed when every chapter is read, solved and accepted',
    { tag: '@student' },
    async ({
      adminApi,
      studentApi,
      studentPage,
      enrolledStudent: _enrolledStudent,
      publishedCourse,
      courseChapters,
      chapterQuiz,
      chapterCodeExercise,
    }) => {
      const courseId = publishedCourse.id;
      const { learning } = studentApi;
      const dashboardPage = new DashboardPage(studentPage);

      await test.step('solve the exercises through the API', async () => {
        await learning.answerQuiz(
          courseId,
          chapterQuiz.chapterId,
          chapterQuiz.id,
          chapterQuiz.answer,
        );
        await learning.submitCode(
          courseId,
          chapterCodeExercise.chapterId,
          chapterCodeExercise.id,
          sumSolution,
          true,
        );
      });

      await test.step('read every chapter and get homework accepted', async () => {
        for (const chapter of courseChapters) {
          await learning.markChapterRead(courseId, chapter.id);
          await learning.submitHomework(
            courseId,
            chapter.id,
            buildHomeworkAnswer(),
          );
          const submission = await learning.homeworkSubmission(
            courseId,
            chapter.id,
          );
          await adminApi.reviews.reviewHomework(courseId, submission.id, {
            status: 'ACCEPTED',
            feedback: '',
          });
        }
      });

      await test.step('dashboard shows the course completed', async () => {
        await dashboardPage.open();
        await dashboardPage.courseCard(publishedCourse.title).expectProgress({
          completed: courseChapters.length,
          total: courseChapters.length,
        });
      });
    },
  );
});
