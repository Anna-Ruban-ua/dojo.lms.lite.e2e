import { type ConsoleMessage, expect, test as base } from '@playwright/test';
import { env } from '@config';

export type ConsoleErrorsMode = 'off' | 'app' | 'all';

type ConsoleFixtures = {
  consoleErrors: ConsoleErrorsMode;
  failOnConsoleErrors: boolean;
  ignoredConsoleErrors: RegExp | null;
};

const fromApp = (message: ConsoleMessage) => {
  const { url } = message.location();
  return url === '' || url.startsWith(env.BASE_URL);
};

export const test = base.extend<ConsoleFixtures>({
  consoleErrors: ['app', { option: true }],
  failOnConsoleErrors: [env.FAIL_ON_CONSOLE_ERRORS, { option: true }],
  ignoredConsoleErrors: [
    /^Failed to load resource: (the server responded with a status of 4\d\d|net::ERR_FAILED)/,
    { option: true },
  ],

  page: async (
    { page, consoleErrors, failOnConsoleErrors, ignoredConsoleErrors },
    use,
    testInfo,
  ) => {
    const errors: string[] = [];

    if (consoleErrors !== 'off') {
      page.on('console', (message) => {
        if (message.type() !== 'error') return;
        if (consoleErrors === 'app' && !fromApp(message)) return;
        if (ignoredConsoleErrors?.test(message.text())) return;
        errors.push(`console: ${message.text()} (${message.location().url})`);
      });
      page.on('pageerror', (error) => {
        errors.push(`pageerror: ${error.message}`);
      });
    }

    await use(page);

    if (errors.length > 0) {
      await testInfo.attach('console-errors', {
        body: errors.join('\n'),
        contentType: 'text/plain',
      });
    }
    if (failOnConsoleErrors) {
      expect(errors, 'page should have no console errors').toEqual([]);
    }
  },
});
