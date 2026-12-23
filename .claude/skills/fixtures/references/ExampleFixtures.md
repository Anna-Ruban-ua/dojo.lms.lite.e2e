# Example fixtures

This is the reference pattern. If existing files differ from it, follow this example.

## Types and extend

```ts
type ApiFixtures = {
  adminApi: {
    auth: AuthController;
    users: UserController;
    courses: CourseController;
    chapters: ChapterController;
  };
};

type TestFixtures = {
  usersToDelete: string[];
  coursesToDelete: string[];
  student: UserData;
  courseOptions: Partial<Course>;
  publishedCourse: Course & { id: string };
};

export const test = base.extend<TestFixtures, ApiFixtures>({
```

## Worker scope: admin API

```ts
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
      });
      await context.dispose();
    },
    { scope: 'worker' },
  ],
```

## A user: own context, disposed before use()

```ts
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
```

## Data with an option

```ts
  courseOptions: [{}, { option: true }],

  publishedCourse: async ({ adminApi, courseOptions }, use) => {
    const course = buildCourse(courseOptions);
    const { id } = await adminApi.courses.createCourse(course);

    await use({ ...course, id });
    await adminApi.courses.deleteCourse(id);
  },
```

```ts
test.use({ courseOptions: { published: false } });
```

## Composition: link existing fixtures, no own cleanup

```ts
  enrolledStudent: async ({ adminApi, student, publishedCourse }, use) => {
    await adminApi.courses.addStudent(publishedCourse.id, student.email);
    await use(student);
  },
```

## One sign-in for a second user: API and page

```ts
  studentRequest: async ({ playwright, student }, use) => {
    const context = await playwright.request.newContext({
      baseURL: env.BASE_URL,
      extraHTTPHeaders: { Origin: env.BASE_URL },
    });
    await new AuthController(context).signIn(student);

    await use(context);
    await context.dispose();
  },

  studentApi: async ({ studentRequest }, use) => {
    await use({ learning: new LearningController(studentRequest) });
  },

  studentPage: async ({ browser, studentRequest }, use) => {
    const context = await browser.newContext({
      baseURL: env.BASE_URL,
      storageState: await studentRequest.storageState(),
    });

    await use(await context.newPage());
    await context.close();
  },
```

## Cleanup list for entities the test creates in the UI

```ts
  coursesToDelete: async ({ adminApi }, use) => {
    const ids: string[] = [];
    await use(ids);
    for (const id of ids) await adminApi.courses.deleteCourseIfExists(id);
  },
```

```ts
coursesToDelete.push((await response.json()).id);
```

## Session from an option

```ts
  userToLogin: [null, { option: true }],

  storageState: async ({ userToLogin, playwright }, use) => {
    if (!userToLogin) {
      await use({ cookies: [], origins: [] });
      return;
    }

    await use(await cachedStorageState(playwright.request, userToLogin));
  },
```
