import { test, expect } from '@fixtures';
import { LessonTab } from '@components';
import { ChapterPage } from '@pages';
import {
  codeSolutionRows,
  runnerTimeout,
  sumExercise,
} from './code-exercise.data';

test.describe('Code exercise', { tag: '@exercises' }, () => {
  test.use({ codeExerciseOptions: sumExercise });

  for (const row of codeSolutionRows) {
    test(
      `[${row.testId}] JavaScript exercise: ${row.title}`,
      { tag: '@student' },
      async ({
        studentPage,
        enrolledStudent: _enrolledStudent,
        publishedCourse,
        chapterCodeExercise,
      }) => {
        const chapterPage = new ChapterPage(studentPage);
        const exercise = chapterPage.codeExerciseByTitle(
          chapterCodeExercise.title,
        );
        const codeAfterReload = {
          submitted: row.code,
          starter: chapterCodeExercise.starter,
        }[row.codeAfterReload];

        await test.step('run the solution', async () => {
          await chapterPage.openChapter(
            publishedCourse.id,
            chapterCodeExercise.chapterId,
          );
          await chapterPage.lessonTabs.open(LessonTab.exercises);
          await exercise.submitCode(row.code);

          await expect(exercise.locators[row.result]).toHaveText(row.expected, {
            timeout: runnerTimeout,
          });
        });

        await test.step('saved state after reload', async () => {
          await studentPage.reload();
          await chapterPage.lessonTabs.open(LessonTab.exercises);

          await expect(exercise.locators.codeInput).toHaveValue(
            codeAfterReload,
          );
          await expect(exercise.locators.doneBadge).toBeVisible({
            visible: row.solved,
          });
        });
      },
    );
  }
});
