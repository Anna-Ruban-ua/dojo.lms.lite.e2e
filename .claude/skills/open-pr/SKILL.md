---
name: open-pr
description: Opens a pull request for the current branch of this repo (dojo.lms.lite.e2e) — runs lint, typecheck and tests, pushes the branch, and creates the PR with gh using the Summary / Changes / How to check format. Use when asked to open, create or prepare a PR ("відкрий PR", "зроби PR", "створи пул реквест", "open a PR"). Not for merging, reviewing or editing an existing PR.
---

# Open PR

Turns a finished feature branch into a pull request into `main`.
The user reviews **Files changed** and merges the PR — this skill never merges.
Follow the Git rules in `CLAUDE.md` (branch names, commit style, no AI attribution, private files).

## 1. Preconditions — stop and report if any fails

- Current branch is **not** `main`.
- Branch name follows the Git rules in `CLAUDE.md`. If not — tell the user, do not rename it yourself.
- `git status` is clean. If there are uncommitted changes — list them and ask; do not commit on your own.
- The branch has commits that `main` does not have: `git log main..HEAD --oneline` is not empty.
- No private files from the Git rules in `CLAUDE.md` are tracked: check `git ls-files`.

## 2. Checks — all must pass

Run in this order and stop at the first failure:

```bash
npm run lint
npm run typecheck
npm test
```

On failure, show the relevant part of the output and stop. Do not create the PR and do not try to fix the code unless the user asks.

Then dispatch the `code-reviewer` agent on the branch and show its report. If it has Critical or Important findings, stop and ask the user whether to fix them first.

## 3. Collect what changed

```bash
git log main..HEAD --oneline
git diff main...HEAD --stat
git diff main...HEAD
```

Read the diff itself, not only the commit messages: the description must match what the code really does.

## 4. Write the title and description (in English)

**Title** — conventional commit format, imperative mood, up to 72 characters:
`<type>: <what the PR does>` — `type` is taken from the branch name.
Example: `test: cover course search and empty state`.

**Description** — exactly these three sections:

```markdown
## Summary
<1–2 sentences: what this PR does and why>

## Changes
- <change grouped by meaning, not one line per file>

## How to check
- `npm run lint`
- `npm run typecheck`
- `npm test`
- <specific steps for this PR, e.g. `npx playwright test tests/e2e/courses --headed`>
```

Rules:
- Changes describe behaviour and structure ("add CoursesPage page object with search and empty state"), not file lists.
- How to check always starts with the three commands above, then PR-specific steps.
- No claims that were not verified in step 2.

See [references/example.md](references/example.md) for a filled-in example.

## 5. Confirm with the user

Show the title and description and ask whether to open the PR with them.
Wait for an explicit yes. Apply any edits the user asks for.

## 6. Push and create

```bash
git push -u origin <branch>
gh pr create --base main --head <branch> --title "<title>" --body-file - <<'EOF'
<description>
EOF
```

## 7. Report

Give the user the PR URL and remind them of the next steps, in the language of the conversation:
1. Review **Files changed** on GitHub.
2. Merge it.
3. Locally: `git switch main && git pull`, then `git branch -d <branch>`.

## Never

- Merge, close or approve the PR.
- Break the Git rules in `CLAUDE.md`.
- Amend or rebase without being asked.
- Skip the checks or the review in step 2.
