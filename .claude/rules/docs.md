---
paths:
  - '**/AGENTS.md'
  - '**/CLAUDE.md'
  - '**/README*'
  - '.claude/**'
---

# Docs

## Writing

- English. Short and exact: real file, command and script names.
- Only what the code does not tell. Do not restate `package.json`, configs or method lists.
- One place per fact. Before writing, `rg` the fact in `AGENTS.md`, `README.md` and `.claude/`; if it is there, point to it.
- True to the code: check every path, command and name before writing it.
- No history (dates, who decided, incidents), no counts that drift, no analogies. An example only where it is shorter than the words.
- A skill has `name` and a `description` that says when to use it, with trigger phrases. A rule has `paths:` only when it is area-specific. An agent has `name`, `description` and `tools`.

## When X changes, update Y

| Change                                                       | Update                                  |
| ------------------------------------------------------------ | --------------------------------------- |
| npm script, setup step, top-level folder, CI job or variable | `README.md`                             |
| Run command, layer, git rule, non-obvious LMS behavior       | `AGENTS.md`                             |
| Rule for `app/`, fixtures, data                              | `.claude/rules/architecture.md`         |
| Rule for specs                                               | `.claude/rules/tests.md`                |
| What may not be read or printed                              | `.claude/rules/secrets.md` and the hook |
| How a kind of work is done                                   | that skill's `SKILL.md`                 |
| A reviewer role                                              | `.claude/agents/<name>.md`              |
