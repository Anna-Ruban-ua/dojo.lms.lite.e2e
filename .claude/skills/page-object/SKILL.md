---
name: page-object
description: Creates or extends a page object, component or modal in app/ui of this repo (dojo.lms.lite.e2e) following the project pattern — XPage + XPageLocators, BasePage/BaseLocator, composition of components, registration in index.ts and pagesFixtures. Use when asked to add a new page, page object, component, locators or page methods ("створи сторінку", "додай page object", "новий компонент", "add a page object"). Not for writing tests or API controllers.
---

# Page object

Adds UI building blocks under `app/ui` that tests use through fixtures.
See [references/ExamplePage.md](references/ExamplePage.md) for a complete page, component and registration.

## 1. Find the real UI first

- Open the page in the state the user sees it, through a seed in `seeds/states.spec.ts`:
  1. Run `npm run seed -- -g "<seed title>"` in the background and wait for `Run "playwright-cli attach tw-<id>"` in its output.
  2. `npx playwright cli attach tw-<id>`, then `npx playwright cli -s=tw-<id> resume` once: the output says `Pause at seeds/states.spec.ts`, and the run log has `SEED_READY courseId=<id>` with the id of the course the seed created.
  3. `npx playwright cli -s=tw-<id> snapshot` gives roles and accessible names; act with `click`, `fill` and snapshot again to reach hidden states. `goto` needs an absolute URL: take the origin from `Page URL` in the CLI output.
  4. When done, `resume` once more: the test ends, cleans up its data and closes the browser. Never kill the run instead: its data would stay in the LMS.
- The same page can render different elements depending on data (enrolled or not, course with or without chapters). Explore every state the new methods need and name the condition in the report.
- No seed lands in the needed state: add one to `seeds/states.spec.ts` (title starts with `seed:`, state built through fixtures, ends with `page.pause()`). If the state needs data no fixture or controller can create yet, stop and report what is missing instead of working around it.
- LMS seed data (demo courses) may be used to look at a page, never in tests.
- The LMS source (`../dojo.lms.lite`) is the fallback for states that are hard to reach; search it with `rg`, not `grep -r` (blocked by the secrets hook).
- Never guess a label or button text. UI strings are Ukrainian and must match exactly.
- Make a block a component when it is reused: it repeats on a page (cards, exercises, submissions) or appears on several pages (header, course form). A separate region of a large page with its own root may also be a component (`LessonTabsComponent`, `HomeworkComponent` in `ChapterPage`). A form that exists only on one small page stays in that page (`AdminChapterPage`).

## 2. Page = folder with two classes (plus an optional texts file)

`app/ui/pages/<Name>Page/`:

- `<Name>PageLocators.ts`: `export class <Name>PageLocators extends BaseLocator`. Only `readonly` fields of type `Locator`, built from `this.page`.
- `<Name>Page.ts`: `export class <Name>Page extends BasePage` with
  - `readonly url = '/path'`, the path without the base URL;
  - `readonly locators: <Name>PageLocators = new <Name>PageLocators(this.page);`
  - components as `readonly` fields: `new XComponent(this.locators.someRoot)`;
  - action methods.

The header comes from `BasePage` as `this.header`; never locate it again in a page.

## 3. Locators

- Priority: `getByRole` with `name` → `getByLabel` → `getByText` → CSS only when nothing else exists (e.g. `.badge`).
- Use `exact: true` when one name is a prefix of another.
- Scope forms and repeated blocks by their content: `this.page.locator('form').filter({ has: this.page.getByRole('button', { name: '…' }) })`.
- Locators that depend on data are arrow functions in the locators class:
  `readonly rowByTitle = (title: string): Locator => this.rows.filter({ has: … });`
- No `nth()` or index-based locators unless the order itself is what is tested.

## 4. Methods

- Names describe the user's intent: `search(query)`, `createCourse(course)`, `deleteCourse()`.
- Actions do not assert. They return `Promise<void>`, or data the test needs (a dialog message, a `Response`).
- Actions do not wait for API responses: a network check is the test's job (`waitForResponse` registered in the test before the action).
- Navigation to a page with a parameter builds the path from `this.url`:
  ```ts
  async openCourse(courseId: string) {
    await this.page.goto(`${this.url}/${courseId}`);
  }
  ```
- A method that returns a component for a dynamic locator returns a new component: `courseCardByTitle(title): CourseCardComponent`.
- Native dialogs go through `ConfirmDialog` from `app/ui/modals`; start `acceptNext()` before the click that opens the dialog.
- `expect*` methods only for a check that is repeated in several tests: `async expectX(): Promise<void>`, web-first assertions only, with a custom message on count checks. The name must start with `expect` (ESLint counts it as an assertion).
- Texts a test compares with (messages, fixed labels it passes to a method) are an exported `as const` object in `<Name>Texts.ts` next to the page or component, with a type from its values when a method takes them. The locators and page files import from it; specs import it through `@texts` (`app/ui/texts.ts`, add an `export *` line there):
  ```ts
  export const QuizMessage = {
    correct: '✓ Правильно!',
    wrong: 'Відповідь неправильна. Спробуйте ще раз.',
  } as const;
  export const LessonTab = { notes: 'Конспект', exercises: 'Вправи' } as const;
  export type LessonTab = (typeof LessonTab)[keyof typeof LessonTab];
  ```
- A text shared by every form of the LMS (the "Збережено" of `RemoteForm`) lives once in `app/ui/components/FormTexts.ts`, not in each texts file.
- The `*Locators.ts` file holds only locators.

## 5. Component

`app/ui/components/<Name>Component/`:

- `<Name>ComponentLocators.ts` and `<Name>Component.ts`, both `extends BaseComponent`.
- Locators are built from `this.root`, never from a page, so the component works inside any container.
- Export from `app/ui/components/index.ts`.

## 6. Register

1. Export the page from `app/ui/pages/index.ts`: `export { <Name>Page } from './<Name>Page/<Name>Page';`
2. Add a fixture in `tests/fixtures/pagesFixtures.ts`: type field `<name>Page: <Name>Page;` and
   `<name>Page: async ({ page }, use) => { await use(new <Name>Page(page)); },`
3. If a student or two-user test needs the page, also add it to `studentPages` or `adminPages` in `tests/fixtures/rolePagesFixtures.ts`: specs never call `new <Name>Page(...)`.
4. Import in code through aliases: `@pages`, `@data`; inside `app/ui` use relative imports. Specs import texts from `@texts`, never `@pages` / `@components`.

## 7. Done when

- `npm run lint` and `npm run typecheck` pass.
- No comments in the code.
- No assertions in action methods, no hard-coded waits (`waitForTimeout`).
