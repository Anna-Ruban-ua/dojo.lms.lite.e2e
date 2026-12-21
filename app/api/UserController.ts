import { type APIRequestContext, expect } from '@playwright/test';

export class UserController {
  constructor(private readonly request: APIRequestContext) {}

  async deleteUser(userId: string) {
    const response = await this.request.delete(`/api/users/${userId}`);

    expect(response.status(), 'user was not deleted').toBe(200);
  }
}
