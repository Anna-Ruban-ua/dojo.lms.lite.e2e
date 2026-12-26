---
name: fixtures
description: Creates or changes a Playwright fixture in tests/fixtures of this repo (dojo.lms.lite.e2e) following the project pattern — test data through the admin API with cleanup after use(), composition of existing fixtures, option fixtures, sessions and extra browser contexts. Use when asked to add a fixture, a precondition, test data setup or cleanup ("додай фікстуру", "зроби фікстуру", "передумова для тесту", "add a fixture"). Not for page objects or tests.
---

# Fixtures

Adds preconditions that tests request by name. See [references/ExampleFixtures.md](references/ExampleFixtures.md) for complete fixtures.

## 1. Reuse first

- Read `tests/fixtures/*.ts`. If an existing fixture gives the state, or gives it with an option, use it; do not write a second one.
- A new fixture that needs a user, a course or the admin API depends on `student`, `publishedCourse`, `adminApi` instead of creating them again. Within one test a fixture is one instance, so every fixture that depends on `student` gets the same user.

## 2. Pick the file

- Page objects: `pagesFixtures.ts`.
- Data created through the API, and its cleanup: `apiFixtures.ts`.
- Sessions and signed-in contexts of the default page: `authFixtures.ts`.
- Watching the default page during every test (console errors): `consoleFixtures.ts`, which overrides `page` so API-only tests do not open a browser.
- Extra signed-in pages for tests with two users (`adminPage`, `studentPage`), their page objects (`adminPages`, `studentPages`) and the student's own API (`studentApi`): `rolePagesFixtures.ts`.
- A new file only for a new kind of fixture. It extends the test whose fixtures it depends on (`apiTest.extend`) and joins `mergeTests` in `tests/fixtures/index.ts`.

## 3. Shape

```ts
name: async ({ adminApi, otherFixture }, use) => {
  const created = await adminApi.x.createX(buildX());
  await use(created);
  await adminApi.x.deleteX(created.id);
},
```

- Add the fixture to the type in the same file. `test.extend<TestFixtures, WorkerFixtures>` takes exactly two type arguments.
- Data comes from builders in `tests/data` (`buildCourse`, `buildChapter`, `buildUser`) and is unique per test.
- `use()` gets what the test needs: the built data plus the ids the API returned (`{ ...course, id }`).
- A fixture that only links existing fixtures (a student enrolled in a course) passes on the entity it changes (`use(student)`); the test takes the rest from their own fixtures (`publishedCourse`).
- Set state through the admin API whenever an admin endpoint can do it (`addStudent` rather than enrolling as the student): it costs no extra sign-in. When the endpoint is the user's own (progress, attempts, homework), use `studentApi.learning`: it reuses the sign-in of `studentPage`.
- Cleanup goes after `use()` and runs even when the test fails. If the test itself may delete the entity, cleanup accepts 404 (`deleteCourseIfExists`).
- The LMS deletes chapters, exercises, attempts, homework, enrollments, progress and files together with their course or user (`ON DELETE CASCADE`). A fixture that only adds those needs no cleanup of its own.
- A list the test fills (`coursesToDelete`, `usersToDelete`) is for entities the test itself creates, in the UI or through the API: the test pushes ids, the fixture deletes them after `use()`.

## 4. Scope and options

- Test scope by default. Worker scope (`[fn, { scope: 'worker' }]`) only for what is safe to share between tests and never changed by them: the admin API.
- A fixture whose input a test may change takes an option fixture: `xOptions: [{}, { option: true }]`, read inside the fixture and set by `test.use({ xOptions: { … } })`.
- An option value is an object, never an array: `test.use` reads an array as `[value, fixtureOptions]` and silently takes only its first element. For several items, key them by name (`chapterOptions: { second: { published: false } }`).
- A fixture that creates a fixed number of items types them as a tuple (`[T, T, T]`), so tests destructure them without `!`.

## 5. Contexts and sessions

- A new API context: `playwright.request.newContext({ baseURL: env.BASE_URL, extraHTTPHeaders: { Origin: env.BASE_URL } })`, `env` from `@config`. Dispose it as soon as it is not needed, before `use()` if the test does not need it.
- A new browser context: `browser.newContext({ baseURL: env.BASE_URL, storageState })`. It does not inherit `use` from the config. Close it after `use()`.
- Every password check costs: the LMS hashes at most two passwords at a time and limits sign-in attempts per email. Sign a user in once per fixture, never in a loop. The admin always comes from the cached session (`cachedStorageState`), `adminApi` included: Playwright starts a new worker after every failed test, and a sign-in per worker would use up the attempts limit.

## 6. Done when

- `npm run lint` and `npm run typecheck` pass.
- A temporary spec that requests the fixture passes, then is deleted.
- After the run nothing the fixture created is left in the LMS. Each run starts a fresh DB, so check it in the same run: a last serial test in the temporary spec, with `test.use({ userToLogin: adminUser })`, calls `userRequest.get('/api/admin/courses')` and finds only seed data.
- No comments in the code.
