import { randomUUID } from 'node:crypto';
import { test, expect } from '@fixtures';
import { ApiError } from '@api';
import { adminUser, buildCourse } from '@data';

test.describe('API security', { tag: ['@security', '@api'] }, () => {
  test(
    '[E2E-1201] Request without a session is unauthorized',
    { tag: '@guest' },
    async ({ userRequest, publishedCourse }) => {
      const response = await userRequest.post(
        `/api/courses/${publishedCourse.id}/enroll`,
      );

      expect(response.status(), 'enroll without a session should be 401').toBe(
        401,
      );
      expect(await response.json()).toEqual({ error: ApiError.unauthorized });
    },
  );

  test.describe('admin', () => {
    test.use({ userToLogin: adminUser });

    test(
      '[E2E-1202] Request without the Origin header is forbidden',
      { tag: '@admin' },
      async ({ request }) => {
        const response = await request.post('/api/courses', {
          data: buildCourse(),
        });

        expect(response.status(), 'request without Origin should be 403').toBe(
          403,
        );
        expect(await response.json()).toEqual({
          error: ApiError.forbiddenOrigin,
        });
      },
    );

    test(
      '[E2E-1203] Malformed JSON body is rejected',
      { tag: '@admin' },
      async ({ userRequest }) => {
        const response = await userRequest.post('/api/courses', {
          headers: { 'Content-Type': 'application/json' },
          data: Buffer.from('{"title":'),
        });

        expect(response.status(), 'malformed JSON should be 400').toBe(400);
        expect(await response.json()).toEqual({
          error: ApiError.malformedJson,
        });
      },
    );

    test(
      '[E2E-1204] Unknown course id is not found',
      { tag: '@admin' },
      async ({ userRequest }) => {
        const response = await userRequest.get(
          `/api/admin/courses/${randomUUID()}`,
        );

        expect(response.status(), 'unknown course should be 404').toBe(404);
        expect(await response.json()).toEqual({
          error: ApiError.courseNotFound,
        });
      },
    );
  });
});
