import { test as base } from '@playwright/test';
import {
  AuthController,
  ChapterController,
  CourseController,
  ExerciseController,
  UserController,
} from '@api';
import {
  adminUser,
  buildChapter,
  buildCourse,
  createUniqueUser,
  type Chapter,
  type Course,
  type UserData,
} from '@data';
import { env } from '@config';

type ApiFixtures = {
  adminApi: {
    auth: AuthController;
    users: UserController;
    courses: CourseController;
    chapters: ChapterController;
    exercises: ExerciseController;
  };
};

type CourseChapter = Chapter & { id: string };
type ThreeOf<T> = [T, T, T];
type ChapterOptions = Partial<
  Record<'first' | 'second' | 'third', Partial<Chapter>>
>;

type TestFixtures = {
  usersToDelete: string[];
  coursesToDelete: string[];
  student: UserData;
  courseOptions: Partial<Course>;
  publishedCourse: Course & { id: string };
  chapterOptions: ChapterOptions;
  courseChapters: ThreeOf<CourseChapter>;
  enrolledStudent: UserData;
};

export const test = base.extend<TestFixtures, ApiFixtures>({
  adminApi: [
    async ({ playwright }, use) => {
      const context = await playwright.request.newContext({
        baseURL: env.BASE_URL,
        extraHTTPHeaders: { Origin: env.BASE_URL },
      });
      const auth = new AuthController(context);
      await auth.signIn(adminUser);

      await use({
        auth,
        users: new UserController(context),
        courses: new CourseController(context),
        chapters: new ChapterController(context),
        exercises: new ExerciseController(context),
      });
      await context.dispose();
    },
    { scope: 'worker' },
  ],

  student: async ({ playwright, adminApi }, use) => {
    const context = await playwright.request.newContext({
      baseURL: env.BASE_URL,
      extraHTTPHeaders: { Origin: env.BASE_URL },
    });
    const user = createUniqueUser();
    const { user: created } = await new AuthController(context).signUp(user);

    await context.dispose();

    await use(user);
    await adminApi.users.deleteUser(created.id);
  },

  usersToDelete: async ({ adminApi }, use) => {
    const ids: string[] = [];
    await use(ids);
    for (const id of ids) await adminApi.users.deleteUser(id);
  },

  courseOptions: [{}, { option: true }],

  publishedCourse: async ({ adminApi, courseOptions }, use) => {
    const course = buildCourse(courseOptions);
    const { id } = await adminApi.courses.createCourse(course);

    await use({ ...course, id });
    await adminApi.courses.deleteCourse(id);
  },

  enrolledStudent: async ({ adminApi, student, publishedCourse }, use) => {
    await adminApi.courses.addStudent(publishedCourse.id, student.email);
    await use(student);
  },

  chapterOptions: [{}, { option: true }],

  courseChapters: async (
    { adminApi, publishedCourse, chapterOptions },
    use,
  ) => {
    const create = async (
      options: Partial<Chapter> = {},
    ): Promise<CourseChapter> => {
      const chapter = buildChapter(options);
      const { id } = await adminApi.chapters.createChapter(
        publishedCourse.id,
        chapter,
      );
      return { ...chapter, id };
    };
    const { first, second, third } = chapterOptions;

    await use([await create(first), await create(second), await create(third)]);
  },

  coursesToDelete: async ({ adminApi }, use) => {
    const ids: string[] = [];
    await use(ids);
    for (const id of ids) await adminApi.courses.deleteCourseIfExists(id);
  },
});
