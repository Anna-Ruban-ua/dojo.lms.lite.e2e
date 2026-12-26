---
paths:
  - 'tests/**'
---

# Tests

## Naming and tags

- Every test title starts with a unique ID: `[E2E-<AAxx>] <what happens>`, where `AA` is the area (`01` sign-up, `02` sign-in, `03` roles, `04` courses, `05` chapters, `06` access, `07` quiz, `08` code exercises, `09` homework, `10` progress, `11` files, `12` API security, `13` user experience, …) and `xx` the case. Before adding one, `rg "E2E-<AA>" tests` to take the next free number.
- `describe` carries the area tag (`@auth`, `@roles`, `@courses`); each test carries the role it runs as (`@guest`, `@student`, `@admin`) or the flow (`@sign-up`, `@sign-in`); `@api` when it checks only HTTP.
- A spec lives in `tests/e2e/<area>/<flow>.spec.ts`; an API-only spec in `tests/api/<flow>.spec.ts`. A device (`test.use({ ...devices['Pixel 7'] })`) can only be set at the top level of a file, so a device spec is a file of its own. DDT rows live next to it in `<flow>.data.ts` and carry `testId`, so the generated title keeps its ID: `` `[${row.testId}] …` ``.

## Setup

- Imports: `test` and `expect` from `@fixtures`, data from `@data`, UI texts from `@texts`. Specs and `*.data.ts` never import `@pages` or `@components` (ESLint `no-restricted-imports`): page objects come from fixtures.
- Signed-in role: `test.use({ userToLogin: adminUser })` on the `describe`. UI login only in tests of login itself.
- A test with two users, or with a student created for the test, takes its page objects from `studentPages` / `adminPages` (`studentPages: { chapterPage }`), never `new XPage(...)` in the spec. `studentPage` / `adminPage` directly only for page-level calls (`reload`, `waitForResponse`, `toHaveURL`).
- A fixture the test needs only for its side effect is requested with an underscore name (`enrolledStudent: _enrolledStudent`), never through a dummy assertion.
- Preconditions go through fixtures and the API (`student`, `publishedCourse`, `courseOptions`), not through UI steps.
- Data the test creates in the UI is cleaned up by a fixture: push its id to `usersToDelete` or `coursesToDelete`. No cleanup code in the test body.
- Test data comes from builders (`createUniqueUser`, `buildCourse`) with overrides, never hard-coded emails or titles.
- A test with several phases splits them with `test.step('<phase>')`.

## Assertions

- Web-first assertions on locators from page objects; no locators in the spec.
- No UI text literals in the spec: expected messages and fixed labels come from `@texts` (`QuizMessage.correct`, `LessonTab.exercises`). Expected texts in DDT rows of `*.data.ts` are the exception.
- Network check: register `page.waitForResponse` before the action, match `new URL(res.url()).pathname` and the method, then assert the status with a message (`'sign-up API should return 201'`).
- A check repeated in several tests is an `expect*` method of the page object.
- A test ends with an assertion, not an action.
- No `waitForTimeout`, no `if` inside a test, no `test.only`.
- A real LMS defect: `test.fail()` plus `annotation: { type: 'known defect', description }`, never a weakened assertion.
