import { type APIRequestContext, expect } from '@playwright/test';

export class UserController {
  constructor(private readonly request: APIRequestContext) {}

  async deleteUser(userId: string) {
    const response = await this.request.delete(`/api/users/${userId}`);

    expect(response.status(), 'user should be deleted').toBe(200);
  }
}
