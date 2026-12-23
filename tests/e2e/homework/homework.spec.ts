import { test, expect } from '@fixtures';
import {
  FormMessage,
  HomeworkStatusLabel,
  LessonTab,
  ReviewMessage,
} from '@components';
import { buildHomeworkAnswer, buildReviewFeedback } from '@data';
import { AdminCoursePage, ChapterPage } from '@pages';

test.describe('Homework', { tag: '@homework' }, () => {
  test(
    '[E2E-0901] Homework goes from submission through revision to accepted',
    { tag: ['@admin', '@student'] },
    async ({
      adminPage,
      studentPage,
      enrolledStudent,
      publishedCourse,
      courseChapters,
    }) => {
      const [first] = courseChapters;
      const chapterPage = new ChapterPage(studentPage);
      const adminCoursePage = new AdminCoursePage(adminPage);
      const review = adminCoursePage.homeworkReview(
        enrolledStudent.email,
        first.title,
      );
      const feedback = buildReviewFeedback();

      const openHomework = async () => {
        await chapterPage.openChapter(publishedCourse.id, first.id);
        await chapterPage.lessonTabs.open(LessonTab.homework);
      };

      await test.step('student submits homework', async () => {
        await openHomework();
        await chapterPage.homework.submit(buildHomeworkAnswer());

        await expect(chapterPage.homework.locators.savedMessage).toHaveText(
          FormMessage.saved,
        );
        await expect(chapterPage.homework.locators.status).toHaveText(
          HomeworkStatusLabel.pending,
        );
      });

      await test.step('admin returns it for revision with a comment', async () => {
        await adminCoursePage.openCourse(publishedCourse.id);
        await adminCoursePage.reviewHomework(
          enrolledStudent.email,
          first.title,
          {
            status: 'REVISION',
            feedback,
          },
        );

        await expect(review.locators.savedMessage).toHaveText(
          FormMessage.saved,
        );
      });

      await test.step('student sees the comment and resubmits', async () => {
        await openHomework();
        await expect(chapterPage.homework.locators.status).toHaveText(
          HomeworkStatusLabel.revision,
        );
        await expect(chapterPage.homework.locators.feedback).toHaveText(
          feedback,
        );

        await chapterPage.homework.resubmit(buildHomeworkAnswer());
        await expect(chapterPage.homework.locators.status).toHaveText(
          HomeworkStatusLabel.pending,
        );
      });

      await test.step('admin accepts the homework', async () => {
        await adminCoursePage.openCourse(publishedCourse.id);
        await adminCoursePage.reviewHomework(
          enrolledStudent.email,
          first.title,
          {
            status: 'ACCEPTED',
            feedback: '',
          },
        );

        await expect(review.locators.savedMessage).toHaveText(
          FormMessage.saved,
        );
      });

      await test.step('student sees it accepted', async () => {
        await openHomework();
        await expect(chapterPage.homework.locators.status).toHaveText(
          HomeworkStatusLabel.accepted,
        );
        await expect(
          chapterPage.homework.locators.acceptedMessage,
        ).toBeVisible();
        await expect(chapterPage.homework.locators.answerInput).toBeHidden();
      });
    },
  );

  test(
    '[E2E-0902] Revision without a comment is rejected',
    { tag: ['@admin', '@student'] },
    async ({
      adminPage,
      studentApi,
      enrolledStudent,
      publishedCourse,
      courseChapters,
    }) => {
      const [first] = courseChapters;
      const adminCoursePage = new AdminCoursePage(adminPage);
      const review = adminCoursePage.homeworkReview(
        enrolledStudent.email,
        first.title,
      );
      await studentApi.learning.submitHomework(
        publishedCourse.id,
        first.id,
        buildHomeworkAnswer(),
      );

      await adminCoursePage.openCourse(publishedCourse.id);
      await adminCoursePage.reviewHomework(enrolledStudent.email, first.title, {
        status: 'REVISION',
        feedback: '',
      });

      await expect(review.locators.errorMessage).toHaveText(
        ReviewMessage.feedbackRequired,
      );

      await adminCoursePage.openCourse(publishedCourse.id);
      await expect(review.locators.summary).toContainText(
        HomeworkStatusLabel.pending,
      );
    },
  );
});
