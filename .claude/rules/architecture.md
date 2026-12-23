---
paths:
  - 'app/**'
  - 'tests/fixtures/**'
  - 'tests/data/**'
  - 'seeds/**'
---

# Architecture

## UI

- Pages, components and modals follow the `page-object` skill.
- Page objects hold actions and `expect*` methods only. Actions never assert.
- A page never locates the header or another shared block itself: it composes a component.

## API

- `app/api/<Entity>Controller.ts` takes an `APIRequestContext` and has one method per endpoint. Each method checks the expected status with `expect(response.status(), '<message>')` and returns the parsed body the caller needs.
- Controllers serve preconditions and cleanup. Tests that check an API response call `userRequest.fetch` themselves.
- A cleanup method that may run after the entity was already deleted accepts 404 too (`deleteCourseIfExists`).

## Fixtures

- `pagesFixtures`, `apiFixtures`, `authFixtures` are merged in `tests/fixtures/index.ts`; a new file joins the same `mergeTests`.
- Test-scoped data fixtures create through the API, `use()` the result and delete after `use()`.
- Worker-scoped fixtures hold only what is safe to share: the admin API context.
- Option fixtures (`[default, { option: true }]`) are the way a test changes a fixture's input (`courseOptions`, `userToLogin`).
- Every API context sets `extraHTTPHeaders: { Origin: env.BASE_URL }`.

## Data

- `tests/data/*.ts` exports types and builders (`buildX(overrides?)`, `createUniqueUser`) that return unique values with faker; no fixed IDs.

## Imports

- Outside `app/`: aliases from `tsconfig.json` (`@pages`, `@api`, `@data`, `@fixtures`, `@config`).
- Inside `app/ui`: relative imports, to avoid barrel cycles.

## Code

- No `any`, no non-null `!` without a reason.
