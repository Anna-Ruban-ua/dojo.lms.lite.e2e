# dojo.lms.lite.e2e

E2E tests (Playwright + TypeScript) for the `dojo.lms.lite` LMS. The app is tested from the outside; LMS code is never changed here.

## Running

- Setup, commands, CI and seeds: [README.md](README.md). The LMS fork must sit next door in `../dojo.lms.lite`; `webServer` starts it through `scripts/e2e-server.mjs` with a fresh DB or reuses one that is already running.
- Env is validated in `app/config/env.ts` (`@config`). In CI the values come from repository `vars` and `secrets`.
- Exploring a live page through a seed: steps are in the [`page-object` skill](.claude/skills/page-object/SKILL.md).

## Rules

Read before working:

- always: [secrets.md](.claude/rules/secrets.md);
- `tests/`: [tests.md](.claude/rules/tests.md);
- `app/`, `tests/fixtures/`, `tests/data/`, `seeds/`: [architecture.md](.claude/rules/architecture.md);
- docs and `.claude/`: [docs.md](.claude/rules/docs.md).

## Layers

- `app/ui/pages`: page objects. Each page is a folder with `XPage.ts` (actions and `expect*`) and `XPageLocators.ts` (locators). Pages extend `BasePage.ts` and `BaseLocator.ts`.
- `app/ui/components`: parts of pages (header, card, form), split into actions and locators the same way. They extend `BaseComponent.ts` and take `root: Locator`.
- `*Texts.ts` next to a page or component: UI texts tests compare with, collected in `app/ui/texts.ts` (`@texts`).
- `app/ui/modals`: native dialogs (`ConfirmDialog`).
- `app/api`: controllers for HTTP requests to the LMS, used for preconditions and cleanup, not for assertions.
- `app/utils`: helpers that know nothing about the LMS pages (`cachedStorageState` keeps one session per user in `.auth/`; `uniqueSuffix` makes test data unique).
- `tests/fixtures`:
  - `pagesFixtures`: page objects;
  - `apiFixtures`: admin API, plus test users, courses, chapters, enrollments, exercises and files; users and courses are deleted after the test, the rest goes with them;
  - `authFixtures`: login via `storageState`, `userRequest`;
  - `rolePagesFixtures`: `adminPage` and `studentPage`, separate browser contexts for tests with two users, with their page objects in `adminPages` / `studentPages`; `studentApi.learning` for the student's own actions through the API (read a chapter, answer an exercise, submit homework). `studentPage` and `studentApi` share one sign-in (`studentRequest`);
  - `consoleFixtures`: wraps `page` and collects console errors and uncaught page errors into a `console-errors` attachment. Options: `consoleErrors` (`off` / `app` / `all`), `ignoredConsoleErrors` (a `RegExp`; by default the browser's "Failed to load resource" lines for 4xx and aborted requests, which negative tests provoke on purpose; 5xx stays reported) and `failOnConsoleErrors` (from `FAIL_ON_CONSOLE_ERRORS`). Only the default `page` is watched, not `adminPage` / `studentPage`; uncaught page errors are reported in `app` and `all` modes, without the `ignoredConsoleErrors` filter. CI fails on console errors.

  All of them are merged in `index.ts` with `mergeTests`.

- `tests/data`: shared types, builders and data (`users`, `courses`, `files`).
- `tests/e2e/<area>`: `*.spec.ts`, with a `*.data.ts` next to it for DDT rows.
- `tests/api`: API-only specs (no browser), for example security checks.
- Import aliases (`@pages`, `@texts`, `@api`, `@fixtures`, `@data`, …) are defined in `tsconfig.json`. Specs may not import `@pages` / `@components` (ESLint).

## Non-obvious LMS behavior

- Every non-GET request must carry an `Origin` header equal to the app URL, or the LMS rejects it. API contexts set it in `extraHTTPHeaders`.
- Sign-in and sign-up are rate-limited:
  - the number of attempts per email is limited, so each test creates its own user;
  - the server hashes at most two passwords at a time and answers 429 to the rest, so `workers` is limited.
- Each `e2e-server` run starts with a fresh DB that holds only seed data. Tests clean up their own data through fixtures.
- Deleting a course asks for confirmation through a native `confirm`. Register the handler before the click (`ConfirmDialog`).
- API errors come back as `{ error: message }`.
- Emails are stored and shown in lowercase; `buildUser` emails contain uppercase letters, so compare a shown email with `email.toLowerCase()`.
- The "Перейти до навчання" link appears only for an enrolled user in a course with at least one chapter; without chapters the page says "Ви записані на курс."
- A lesson shows the "Відео", "ДЗ" and "Вправи" tabs only when the chapter has a video, homework or exercises. A reload opens "Конспект" again.
- JavaScript exercises run in the browser. A run that ends in an error (syntax, no `solve`, the 5-second limit) is not sent to the server, so it is not saved. The server trusts the `passed` flag the browser sends.
- A chapter counts as completed on the dashboard only when it is read, every exercise has a passed attempt and its homework (if it has one) is accepted.
- Accepted homework cannot be submitted again (409). The admin API has no list of submissions: a submission id comes from the student's `GET /api/courses/:id/chapters/:chapterId`.
- The session is an httpOnly cookie. Saved states live in `.auth/` and are not committed.

## Code

- No comments in code or config. Explanations go in the PR.

## Git

- Branches: `<type>/<short-kebab-description>`, where `type` is one of `feat`, `fix`, `test`, `chore`, `ci`, `docs`, `refactor`. One branch per slice, merged into `main` through a PR.
- Commits: conventional commits in English, imperative mood (`test: cover catalog search`). Split commits by meaning, not by file.
- No AI attribution: no `Co-Authored-By: Claude` trailer and no "Generated with Claude Code" line in commits or PRs.
- Never push to `main`, never `--force`, never merge a PR. Commit and push only when asked.
- Never commit private files: `PLAN.md`, `HANDOFF.md`, `.claude/course-notes/`, `.claude/skills/coursework-mentor/`, `.env`, `.auth/`.
