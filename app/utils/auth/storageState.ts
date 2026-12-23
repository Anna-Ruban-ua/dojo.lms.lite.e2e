import { type APIRequest } from '@playwright/test';
import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { AuthController } from '@api';
import { type UserData } from '@data';
import { env } from '@config';

export type Credentials = Pick<UserData, 'email' | 'password'>;

export async function cachedStorageState(
  request: APIRequest,
  user: Credentials,
): Promise<string> {
  const path = `.auth/${user.email}.json`;
  const context = await request.newContext({
    baseURL: env.BASE_URL,
    extraHTTPHeaders: { Origin: env.BASE_URL },
    storageState: existsSync(path) ? path : undefined,
  });

  const check = await context.get('/dashboard', { maxRedirects: 0 });
  if (check.status() !== 200) {
    await new AuthController(context).signIn(user);
    mkdirSync('.auth', { recursive: true });
    const tmpPath = `${path}.${process.pid}.tmp`;
    writeFileSync(tmpPath, JSON.stringify(await context.storageState()));
    renameSync(tmpPath, path);
  }
  await context.dispose();

  return path;
}
