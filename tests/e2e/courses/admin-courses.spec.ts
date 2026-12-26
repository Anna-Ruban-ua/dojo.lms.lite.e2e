import { test, expect } from '@fixtures';
import { FormMessage } from '@components';
import { adminUser, buildCourse } from '@data';
import { AdminCourseMessage } from '@pages';

test.describe('Admin courses', { tag: '@courses' }, () => {
  test.use({ userToLogin: adminUser });

  test(
    '[E2E-0401] Admin creates, edits and deletes a course via UI',
    { tag: '@admin' },
    async ({ page, adminCoursesPage, adminCoursePage, coursesToDelete }) => {
      const course = buildCourse({ published: false });
      const updatedCourse = {
        ...course,
        title: `${course.title} updated`,
        published: true,
      };

      await test.step('create course', async () => {
        await adminCoursesPage.open();

        const responsePromise = page.waitForResponse(
          (res) =>
            new URL(res.url()).pathname === '/api/courses' &&
            res.request().method() === 'POST',
        );
        await adminCoursesPage.createCourse(course);
        const response = await responsePromise;

        expect(response.status(), 'create course API should return 201').toBe(
          201,
        );
        coursesToDelete.push((await response.json()).id);

        await expect(adminCoursePage.locators.courseHeader).toHaveText(
          course.title,
        );
      });

      await test.step('edit course', async () => {
        await adminCoursePage.updateCourse(updatedCourse);

        await expect(
          adminCoursePage.settingsForm.locators.successMessage,
        ).toHaveText(FormMessage.saved);
        await expect(adminCoursePage.locators.courseHeader).toHaveText(
          updatedCourse.title,
        );
      });

      await test.step('delete course', async () => {
        const dialogMessage = await adminCoursePage.deleteCourse();

        expect(dialogMessage).toBe(AdminCourseMessage.deleteConfirm);
        await expect(page).toHaveURL(adminCoursesPage.url);
        await expect(
          adminCoursesPage.locators.courseRowByTitle(updatedCourse.title),
        ).toHaveCount(0);
      });
    },
  );
});
