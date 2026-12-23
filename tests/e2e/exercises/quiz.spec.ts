import { test, expect } from '@fixtures';
import { LessonTab, QuizMessage } from '@components';
import { correctOption, wrongOption } from '@data';
import { ChapterPage } from '@pages';

test.describe('Quiz', { tag: '@exercises' }, () => {
  test(
    '[E2E-0701] Quiz is solved after a wrong answer and stays solved after reload',
    { tag: '@student' },
    async ({
      studentPage,
      enrolledStudent: _enrolledStudent,
      publishedCourse,
      chapterQuiz,
    }) => {
      const chapterPage = new ChapterPage(studentPage);
      const quiz = chapterPage.quizByTitle(chapterQuiz.title);
      const correct = correctOption(chapterQuiz);

      await chapterPage.openChapter(publishedCourse.id, chapterQuiz.chapterId);
      await chapterPage.lessonTabs.open(LessonTab.exercises);

      await test.step('wrong answer', async () => {
        await quiz.answer(wrongOption(chapterQuiz));
        await expect(quiz.locators.result).toHaveText(QuizMessage.wrong);
      });

      await test.step('not solved after reload', async () => {
        await studentPage.reload();
        await chapterPage.lessonTabs.open(LessonTab.exercises);

        await expect(quiz.locators.doneBadge).toBeHidden();
      });

      await test.step('correct answer on retry', async () => {
        await quiz.answer(correct);
        await expect(quiz.locators.result).toHaveText(QuizMessage.correct);
      });

      await test.step('solved after reload', async () => {
        await studentPage.reload();
        await chapterPage.lessonTabs.open(LessonTab.exercises);

        await expect(quiz.locators.doneBadge).toBeVisible();
        await expect(quiz.locators.option(correct)).toBeChecked();
      });
    },
  );

  test(
    '[E2E-0702] Quiz attempt API returns whether the answer passed',
    { tag: '@student' },
    async ({
      studentPage,
      enrolledStudent: _enrolledStudent,
      publishedCourse,
      chapterQuiz,
    }) => {
      const chapterPage = new ChapterPage(studentPage);
      const quiz = chapterPage.quizByTitle(chapterQuiz.title);
      const attemptPath = `/api/courses/${publishedCourse.id}/chapters/${chapterQuiz.chapterId}/exercises/${chapterQuiz.id}/attempt`;
      const waitForAttempt = () =>
        studentPage.waitForResponse(
          (res) =>
            new URL(res.url()).pathname === attemptPath &&
            res.request().method() === 'POST',
        );

      await chapterPage.openChapter(publishedCourse.id, chapterQuiz.chapterId);
      await chapterPage.lessonTabs.open(LessonTab.exercises);

      await test.step('wrong answer is not passed', async () => {
        const responsePromise = waitForAttempt();
        await quiz.answer(wrongOption(chapterQuiz));
        const response = await responsePromise;

        expect(response.status(), 'attempt API should return 200').toBe(200);
        expect(await response.json()).toEqual({ passed: false });
      });

      await test.step('correct answer is passed', async () => {
        const responsePromise = waitForAttempt();
        await quiz.answer(correctOption(chapterQuiz));
        const response = await responsePromise;

        expect(response.status(), 'attempt API should return 200').toBe(200);
        expect(await response.json()).toEqual({ passed: true });
      });
    },
  );
});
