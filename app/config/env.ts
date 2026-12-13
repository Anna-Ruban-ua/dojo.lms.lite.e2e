import { existsSync } from 'node:fs';
import { bool, cleanEnv, email, str, url } from 'envalid';

if (existsSync('.env')) process.loadEnvFile('.env');

export const env = cleanEnv(process.env, {
  BASE_URL: url(),
  ADMIN_EMAIL: email(),
  ADMIN_PASSWORD: str(),
  STUDENT_EMAIL: email(),
  STUDENT_PASSWORD: str(),
  FAIL_ON_CONSOLE_ERRORS: bool({ default: false }),
});
