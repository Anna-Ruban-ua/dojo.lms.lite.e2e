# Example PR

Branch: `chore/project-setup`

**Title:** `chore: set up Playwright project with LMS web server and tooling`

**Description:**

```markdown
## Summary
Sets up the Playwright + TypeScript project so that `npm test` starts dojo.lms.lite on its own and runs a smoke test against it.

## Changes
- Initialize the project with playwright-seed: TypeScript, tsconfig, ESLint + Prettier with eslint-plugin-playwright rules
- Pin TypeScript to 5.9 for compatibility with typescript-eslint
- Start the LMS via `webServer` (`scripts/e2e-server.mjs`, port 3106, fresh database per run)
- Configure reporters (list + html, github on CI), retries, trace and screenshots on failure, single chromium project
- Add npm scripts: test, test:headed, test:smoke, lint, typecheck, report
- Add `.prettierrc` and VS Code recommended extensions and settings
- Run the CI workflow manually only until the LMS is set up in CI

## How to check
- `npm run lint`
- `npm run typecheck`
- `npm test`
- In `../dojo.lms.lite` run `npm run build` first if `.next/standalone` is missing
```
