import { type APIRequestContext, expect } from '@playwright/test';
import { type UserData } from '@data';

type UserResponse = {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
};
export class AuthController {
  constructor(private readonly request: APIRequestContext) {}

  async signUp(user: UserData): Promise<UserResponse> {
    const response = await this.request.post('/api/auth/sign-up', {
      data: user,
    });

    expect(response.status(), 'user should be created').toBe(201);

    return response.json();
  }

  async signIn(
    user: Pick<UserData, 'email' | 'password'>,
  ): Promise<UserResponse> {
    const response = await this.request.post('/api/auth/sign-in', {
      data: user,
    });

    expect(response.status(), 'user should be signed in').toBe(200);

    return response.json();
  }
}
