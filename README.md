# dojo.lms.lite.e2e

[![Playwright Tests](https://github.com/Anna-Ruban-ua/dojo.lms.lite.e2e/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/Anna-Ruban-ua/dojo.lms.lite.e2e/actions/workflows/playwright.yml)
[![Test report](https://img.shields.io/badge/test%20report-latest-2EAD33)](https://anna-ruban-ua.github.io/dojo.lms.lite.e2e/)

**[Open the latest test report →](https://anna-ruban-ua.github.io/dojo.lms.lite.e2e/)**

End-to-end tests for [dojo.lms.lite](https://github.com/Anna-Ruban-ua/dojo.lms.lite), a small learning management system, written with Playwright and TypeScript. The capstone project of the QA Dojo course "E2E automation: Playwright + AI".

The tests cover sign-up and sign-in, roles, courses, chapters, course access, quizzes, JavaScript exercises, homework review, course progress, files, API security and a few UX checks (see [Test coverage](#test-coverage)). Tests create their own data and remove it afterwards.

## Getting started

Requirements: Node.js 22 and Git.

1. Clone the LMS fork next to this repository and build it once:

   ```bash
   git clone https://github.com/Anna-Ruban-ua/dojo.lms.lite.git
   cd dojo.lms.lite && npm ci && npm run build && cd ..
   ```

   The folders must sit side by side: `dojo.lms.lite/` and `dojo.lms.lite.e2e/`.

2. Install this project and the browser:

   ```bash
   git clone https://github.com/Anna-Ruban-ua/dojo.lms.lite.e2e.git
   cd dojo.lms.lite.e2e
   npm ci
   npx playwright install chromium
   ```

3. Create `.env` from `.env.example`: `BASE_URL=http://127.0.0.1:3106` (the address `webServer` waits on), and the seed accounts from the LMS fork's README. `FAIL_ON_CONSOLE_ERRORS=true` makes console errors fail a test. The values are validated in [`app/config/env.ts`](app/config/env.ts).

## Running

| Command                              | What it does                                                                                                                                                           |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test`                           | Runs all tests. Playwright starts the LMS with a fresh database, or reuses one that is already running (`webServer` in [`playwright.config.ts`](playwright.config.ts)) |
| `npm run test:headed`                | The same in a visible browser                                                                                                                                          |
| `npx playwright test --ui`           | UI mode                                                                                                                                                                |
| `npm run report`                     | Opens the last HTML report                                                                                                                                             |
| `npm run lint` / `npm run typecheck` | ESLint with Prettier / TypeScript                                                                                                                                      |
| `npm run seed -- -g "<seed title>"`  | Opens the app in a prepared state for exploration, see [Seeds](#seeds)                                                                                                 |

CI runs lint, typecheck and the tests on every push and pull request to `main` ([workflow](.github/workflows/playwright.yml)) with `FAIL_ON_CONSOLE_ERRORS=true`, so console errors fail a test, and attaches the HTML report as an artifact. After each run on `main` the report is published to GitHub Pages.

## Project structure

```
app/
  api/            controllers: one method per LMS endpoint, for preconditions and cleanup
  config/env.ts   environment variables (envalid)
  ui/pages/       page objects: XPage.ts (actions, expect*), XPageLocators.ts, XPageTexts.ts
  ui/components/  parts of pages: cards, forms, lesson tabs, homework, header
  ui/modals/      native dialogs (ConfirmDialog)
  ui/texts.ts     UI texts the tests compare with (@texts)
  utils/          cached login session, unique suffix
tests/
  fixtures/       pages, admin API and test data, sessions, two-user pages, console errors
  data/           types and builders (buildUser, buildCourse, buildChapter, files)
  e2e/<area>/     specs, with *.data.ts rows for data-driven tests
  api/            API-only specs
seeds/            prepared states for live exploration
.claude/          Claude Code setup: rules, skills, agent, hook
```

Specs take page objects only from fixtures and import UI texts from `@texts`. ESLint forbids importing `@pages` and `@components` in specs.

## Test coverage

| Area                 | Spec                                                                           | IDs            | Tests |
| -------------------- | ------------------------------------------------------------------------------ | -------------- | ----- |
| Sign-up              | [`auth/sign-up.spec.ts`](tests/e2e/auth/sign-up.spec.ts)                       | E2E-0101..0105 | 5     |
| Sign-in and session  | [`auth/sign-in.spec.ts`](tests/e2e/auth/sign-in.spec.ts)                       | E2E-0201..0206 | 6     |
| Roles                | [`roles/roles.spec.ts`](tests/e2e/roles/roles.spec.ts)                         | E2E-0301..0307 | 7     |
| Course management    | [`courses/admin-courses.spec.ts`](tests/e2e/courses/admin-courses.spec.ts)     | E2E-0401       | 1     |
| Catalog              | [`courses/catalog.spec.ts`](tests/e2e/courses/catalog.spec.ts)                 | E2E-0402..0407 | 6     |
| Chapters             | [`chapters/chapters.spec.ts`](tests/e2e/chapters/chapters.spec.ts)             | E2E-0501..0504 | 4     |
| Course access        | [`access/access.spec.ts`](tests/e2e/access/access.spec.ts)                     | E2E-0601..0604 | 4     |
| Quiz                 | [`exercises/quiz.spec.ts`](tests/e2e/exercises/quiz.spec.ts)                   | E2E-0701..0702 | 2     |
| JavaScript exercises | [`exercises/code-exercise.spec.ts`](tests/e2e/exercises/code-exercise.spec.ts) | E2E-0801..0805 | 5     |
| Homework             | [`homework/homework.spec.ts`](tests/e2e/homework/homework.spec.ts)             | E2E-0901..0902 | 2     |
| Course progress      | [`progress/progress.spec.ts`](tests/e2e/progress/progress.spec.ts)             | E2E-1001..1002 | 2     |
| Files                | [`files/files.spec.ts`](tests/e2e/files/files.spec.ts)                         | E2E-1101..1106 | 6     |
| API security         | [`api/security.spec.ts`](tests/api/security.spec.ts)                           | E2E-1201..1204 | 4     |
| Mobile and keyboard  | [`ux/mobile.spec.ts`](tests/e2e/ux/mobile.spec.ts)                             | E2E-1301       | 1     |
| Network failure      | [`ux/network.spec.ts`](tests/e2e/ux/network.spec.ts)                           | E2E-1302       | 1     |

E2E-0407 is a known LMS defect, marked with `test.fail()` and a `known defect` annotation: after «Скинути» the search box and the category keep their old values, so «Знайти» applies the old filter again.

E2E-1302 checks that a failed request shows an error and keeps the user on `/sign-in`, but not the error text: the LMS shows the browser's own message ("Failed to fetch" in Chromium), which differs between browsers.

## Where the course requirements are met

| Requirement                            | Where                                                                                                                                                                                                                                                                              |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ≥ 10 tests of the main features        | see [Test coverage](#test-coverage)                                                                                                                                                                                                                                                |
| Fixtures (`test.extend`, `mergeTests`) | [`tests/fixtures/`](tests/fixtures), merged in [`index.ts`](tests/fixtures/index.ts)                                                                                                                                                                                               |
| Configured `playwright.config.ts`      | [`playwright.config.ts`](playwright.config.ts): webServer, reporters, retries and workers for CI, seed mode                                                                                                                                                                        |
| ≥ 5 page objects for pages and modals  | pages in [`app/ui/pages/`](app/ui/pages), [`ConfirmDialog`](app/ui/modals/ConfirmDialog.ts)                                                                                                                                                                                        |
| Loops and conditions                   | `for...of` over chapters in [`chapters.spec.ts`](tests/e2e/chapters/chapters.spec.ts) and over DDT rows; `if` in [`consoleFixtures.ts`](tests/fixtures/consoleFixtures.ts) and [`authFixtures.ts`](tests/fixtures/authFixtures.ts)                                                 |
| ≥ 1 data-driven scenario               | [`sign-up.data.ts`](tests/e2e/auth/sign-up.data.ts), [`sign-in.data.ts`](tests/e2e/auth/sign-in.data.ts), [`roles.data.ts`](tests/e2e/roles/roles.data.ts), [`code-exercise.data.ts`](tests/e2e/exercises/code-exercise.data.ts), [`files.data.ts`](tests/e2e/files/files.data.ts) |
| Network checks                         | `waitForResponse` in [`sign-up.spec.ts`](tests/e2e/auth/sign-up.spec.ts), [`access.spec.ts`](tests/e2e/access/access.spec.ts), [`quiz.spec.ts`](tests/e2e/exercises/quiz.spec.ts); `page.route` in [`network.spec.ts`](tests/e2e/ux/network.spec.ts)                               |
| GitHub Actions                         | [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)                                                                                                                                                                                                             |
| ⭐ storageState                        | [`cachedStorageState`](app/utils/auth/storageState.ts) used by the session and admin API fixtures in [`tests/fixtures/`](tests/fixtures)                                                                                                                                           |
| ⭐ Cookies                             | E2E-0203 checks the httpOnly session cookie in [`sign-in.spec.ts`](tests/e2e/auth/sign-in.spec.ts)                                                                                                                                                                                 |
| ⭐ Sign-in through HTTP                | [`AuthController`](app/api/AuthController.ts) in the session fixtures; UI sign-in only in sign-in tests                                                                                                                                                                            |
| ⭐ ESLint and Prettier                 | [`eslint.config.mts`](eslint.config.mts), [`.prettierrc`](.prettierrc)                                                                                                                                                                                                             |
| ⭐ Path aliases                        | [`tsconfig.json`](tsconfig.json): `@pages`, `@components`, `@texts`, `@api`, `@data`, `@fixtures`, `@config`, `@utils`                                                                                                                                                             |
| ⭐ Console errors                      | [`consoleFixtures.ts`](tests/fixtures/consoleFixtures.ts) with `off` / `app` / `all` modes                                                                                                                                                                                         |
| ⭐ Composition                         | components inside pages, for example `ChapterPage` with lesson tabs, homework, quiz and code exercise components                                                                                                                                                                   |

## Design decisions

- **Sessions come from a fixture, not from a global setup.** [`cachedStorageState`](app/utils/auth/storageState.ts) keeps one saved session per user and checks it with `GET /dashboard` before use. A session that was revoked (for example by signing out) or that belongs to a previous run's database is replaced by a fresh sign-in. The role is chosen per `describe` with `test.use({ userToLogin })`.
- **HTTP 429 and parallel runs.** The LMS hashes at most two passwords at the same time for the whole server, so a pool of users would not help. Locally the suite runs with two workers and in CI with one, and sign-ins are kept to a minimum: the cached session, one shared sign-in for a student's API and browser page (`studentRequest`), and the admin API, which reuses the cached admin session, so workers restarted after failures do not use up the sign-in limit.
- **Each test owns its data.** Users and courses are created in fixtures and deleted after the test; chapters, enrollments, exercises, attempts, submissions and files go with their course or user.
- **Controllers expect success.** They serve preconditions and cleanup. Tests that check an error response call the API themselves through `userRequest` or `request`.
- **UI texts live next to their page.** `*Texts.ts` files hold the messages and labels tests compare with, so a text change in the LMS is fixed in one place.

## Seeds

`npm run seed -- -g "<seed title>"` runs one test from [`seeds/states.spec.ts`](seeds/states.spec.ts) (only with `SEED=1`; normal runs and CI never see them). The seed prepares a state through the API, for example an enrolled student with exercises, opens the page and pauses. `npx playwright cli attach tw-<id>` then connects to the paused browser, so a person or Claude can explore the real page before writing page objects.

## Working with Claude Code

- [`AGENTS.md`](AGENTS.md): instructions for any coding agent, with the project map, non-obvious LMS behavior and Git rules.
- [`.claude/rules/`](.claude/rules): path-scoped rules for tests, architecture, docs and secrets.
- [`.claude/skills/`](.claude/skills): `page-object`, `fixtures` and `open-pr` skills.
- [`.claude/agents/code-reviewer.md`](.claude/agents/code-reviewer.md): a read-only reviewer that `open-pr` runs before every pull request.
- [`.claude/hooks/block-secret-reads.mjs`](.claude/hooks/block-secret-reads.mjs) with `deny` rules in [`.claude/settings.json`](.claude/settings.json): Claude cannot read `.env`, saved sessions or dump the environment.

## How AI was used

The project was built with Claude Code.

**Me**

- set up the project: Playwright config with `webServer`, environment variables validated with `envalid`, ESLint and Prettier, path aliases, and the CI secrets and variables in GitHub
- designed the base of the framework: `BasePage`, `BaseLocator` and `BaseComponent`, page objects split into actions and locators, API controllers, and fixtures merged with `mergeTests`
- wrote the first page objects, controllers and fixtures, and the first sign-up tests
- worked slice by slice, one branch and one pull request per slice, and set the project rules: test IDs and tags, no comments in code, UI texts out of specs
- reviewed every change before it was committed and every pull request before merging
- checked the trace of every new test and the mutation check (one broken expectation at a time) to make sure each test does what its title says and fails with a clear message
- decided which `code-reviewer` findings to fix and whether a behavior is an LMS defect or expected

**Claude**

- reviewed my code and gave hints in the first slices
- wrote page objects, fixtures, controllers and tests on request in later slices
- explored live pages through seeds to find roles and accessible names
- ran lint, typecheck, the tests, trace reviews and mutation checks before each pull request
- reviewed every branch with the read-only `code-reviewer` agent before a pull request

**AI mistakes found during review**

- **E2E-0406, catalog reset.** Claude claimed that «Скинути» clears the search box but keeps the category. The test never typed anything into the search box, so that check could not fail. In fact both fields keep their old values. The useless check was removed, and the stale filter became a separate known-defect test, E2E-0407.
- **E2E-0103..0105, invalid sign-up.** The tests checked only that the browser marked the field as invalid, not that the form was stopped: with validation turned off, the request was sent and the tests still passed. They now also check that no sign-up request is sent.
