import { test } from '@fixtures';
import {
  adminUser,
  buildHomeworkAnswer,
  correctOption,
  studentUser,
} from '@data';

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

test.describe('admin with chapters', () => {
  test.use({ userToLogin: adminUser });

  test('seed: admin with course chapters', async ({
    page,
    adminCoursePage,
    publishedCourse,
    courseChapters,
  }) => {
    await adminCoursePage.openCourse(publishedCourse.id);
    console.log(
      `SEED_READY courseId=${publishedCourse.id} chapterIds=${courseChapters.map((c) => c.id).join(',')}`,
    );
    await page.pause();
  });
});

test('seed: enrolled student with course chapters', async ({
  studentPage,
  enrolledStudent,
  publishedCourse,
  courseChapters,
}) => {
  await studentPage.goto(`/courses/${publishedCourse.id}`);
  console.log(
    `SEED_READY courseId=${publishedCourse.id} student=${enrolledStudent.email} chapterIds=${courseChapters.map((c) => c.id).join(',')}`,
  );
  await studentPage.pause();
});

test('seed: enrolled student with exercises', async ({
  studentPage,
  enrolledStudent: _enrolledStudent,
  publishedCourse,
  chapterQuiz,
  chapterCodeExercise,
}) => {
  await studentPage.goto(
    `/learn/${publishedCourse.id}/${chapterQuiz.chapterId}`,
  );
  console.log(
    `SEED_READY courseId=${publishedCourse.id} quiz="${chapterQuiz.title}" answer=${correctOption(chapterQuiz)} code="${chapterCodeExercise.title}"`,
  );
  await studentPage.pause();
});

test.describe('admin with submitted homework', () => {
  test.use({ userToLogin: adminUser });

  test('seed: admin with submitted homework', async ({
    page,
    adminCoursePage,
    studentApi,
    enrolledStudent,
    publishedCourse,
    courseChapters,
  }) => {
    const [first] = courseChapters;
    await studentApi.learning.submitHomework(
      publishedCourse.id,
      first.id,
      buildHomeworkAnswer(),
    );
    await adminCoursePage.openCourse(publishedCourse.id);
    console.log(
      `SEED_READY courseId=${publishedCourse.id} chapterId=${first.id} student=${enrolledStudent.email}`,
    );
    await page.pause();
  });
});
