#!/usr/bin/env node
import { readFileSync } from 'node:fs';

const TEMPLATES = ['.env.example'];

const BLOCKED = [
  /\.env(?![a-z0-9_-])/i,
  /(^|[\s/'"=])\.auth(\/|\s|$|['"])/,
  /settings\.local\.json/i,
  /(^|[;&|(]\s*)(printenv|env|export\s+-p|declare\s+-[px]|npm\s+run\s+env)(\s|$)/,
  /(^|[;&|(]\s*)set\s*($|[;&|)])/,
  /\$\{?(ADMIN_PASSWORD|STUDENT_PASSWORD)\b/,
  /(?<!git\s)\b[ef]?grep\b[^;&|\n]*\s(-[a-zA-Z]*[rR][a-zA-Z]*|--recursive|--dereference-recursive)(?=\s|$)/,
  /\brg\b[^;&|\n]*\s(-[a-zA-Z]*[u.][a-zA-Z]*|--no-ignore\S*|--unrestricted|--hidden)(?=\s|$)/,
];

const FIELDS = ['command', 'file_path', 'path', 'glob'];

const MESSAGE =
  'Blocked by .claude/hooks/block-secret-reads.mjs: this call touches a secret-bearing file ' +
  '(.env, .auth/, settings.local.json), dumps the environment, expands a password variable ' +
  'or searches recursively past .gitignore. Never read these. If a value is needed, ask the user ' +
  'to put it in .env. To search code for env usage, use plain rg with process[.]env.';

let payload;

try {
  payload = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0);
}

const input = payload?.tool_input ?? {};
const fields = payload?.tool_name === 'Glob' ? [...FIELDS, 'pattern'] : FIELDS;
let haystack = fields.map((field) => String(input[field] ?? '')).join(' ');

for (const template of TEMPLATES) {
  haystack = haystack.split(template).join('');
}

if (BLOCKED.some((pattern) => pattern.test(haystack))) {
  process.stderr.write(`${MESSAGE}\n`);
  process.exit(2);
}

process.exit(0);
