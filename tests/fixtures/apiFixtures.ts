import { test as base } from '@playwright/test';
import {
  AttachmentController,
  AuthController,
  ChapterController,
  CourseController,
  ExerciseController,
  ReviewController,
  UserController,
} from '@api';
import {
  adminUser,
  buildChapter,
  buildCodeExercise,
  buildCourse,
  buildQuiz,
  buildTextFile,
  createUniqueUser,
  type Chapter,
  type CodeExercise,
  type Course,
  type FileData,
  type Quiz,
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
    reviews: ReviewController;
    attachments: AttachmentController;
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
  chapterQuiz: Quiz & { id: string; chapterId: string };
  codeExerciseOptions: Partial<Omit<CodeExercise, 'kind'>>;
  chapterCodeExercise: CodeExercise & { id: string; chapterId: string };
  courseFile: FileData & { id: string };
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
        reviews: new ReviewController(context),
        attachments: new AttachmentController(context),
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

  chapterQuiz: async ({ adminApi, publishedCourse, courseChapters }, use) => {
    const [first] = courseChapters;
    const quiz = buildQuiz();
    const { id } = await adminApi.exercises.createQuiz(
      publishedCourse.id,
      first.id,
      quiz,
    );

    await use({ ...quiz, id, chapterId: first.id });
  },

  codeExerciseOptions: [{}, { option: true }],

  chapterCodeExercise: async (
    { adminApi, publishedCourse, courseChapters, codeExerciseOptions },
    use,
  ) => {
    const [first] = courseChapters;
    const exercise = buildCodeExercise(codeExerciseOptions);
    const { id } = await adminApi.exercises.createCodeExercise(
      publishedCourse.id,
      first.id,
      exercise,
    );

    await use({ ...exercise, id, chapterId: first.id });
  },

  courseFile: async ({ adminApi, publishedCourse }, use) => {
    const file = buildTextFile();
    const { id } = await adminApi.attachments.uploadFile(
      publishedCourse.id,
      file,
    );

    await use({ ...file, id });
  },

  coursesToDelete: async ({ adminApi }, use) => {
    const ids: string[] = [];
    await use(ids);
    for (const id of ids) await adminApi.courses.deleteCourseIfExists(id);
  },
});
