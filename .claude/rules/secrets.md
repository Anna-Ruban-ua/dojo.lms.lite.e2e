# Secrets

## Never read

`.claude/settings.json` (`deny`) and `.claude/hooks/block-secret-reads.mjs` close:

- `.env` and its variants (`.env.example` stays readable);
- `.auth/` with saved sessions;
- `settings.local.json`;
- environment dumps (`env`, `printenv`, `export -p`, `declare -x`, bare `set`) and `$ADMIN_PASSWORD` / `$STUDENT_PASSWORD`;
- recursive `grep` and `rg --hidden` / `--no-ignore` / `-u`, which read ignored files without naming them.

The hook matches the command text, so `process.env` in a command is blocked too: search for `process[.]env`.

- Do not work around the block: do not edit the hook or `deny`, and do not reach the same file with another tool.
- When a value is needed, ask the user to put it in `.env` themselves. Never ask to paste it into the chat.

## Never output

A secret can still reach the context (pasted, in an error body, in a CI log):

- never print it in a reply, a file, a commit, a PR or a test title; refer to it by variable name;
- never log it in code;
- never print the `env` object from `@config` or any of its password fields, in a script, a test or a one-off command.

## Code

- Read secrets through `env` from `@config` (`app/config/env.ts`), never hardcode a value.
- A new env var goes into `app/config/env.ts` and `.env.example` (name only); a CI one also into the workflow `env` from `vars` or `secrets`. A new password variable also goes into the `$VAR` pattern of the hook.
- Seed users' emails from `.env` are not secrets; passwords are.
