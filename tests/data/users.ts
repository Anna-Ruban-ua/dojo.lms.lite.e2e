import { faker } from '@faker-js/faker';
import { uniqueSuffix } from '@utils';
import { env } from '@config';

export type UserData = {
  name: string;
  email: string;
  password: string;
};

export const createUniqueUser = (overrides?: Partial<UserData>): UserData => {
  return {
    name: faker.person.fullName(),
    email: `test-user-${uniqueSuffix()}@te.st`,
    password: faker.internet.password(),
    ...overrides,
  };
};

export const adminUser: Pick<UserData, 'email' | 'password'> = {
  email: env.ADMIN_EMAIL,
  password: env.ADMIN_PASSWORD,
};

export const studentUser: Pick<UserData, 'email' | 'password'> = {
  email: env.STUDENT_EMAIL,
  password: env.STUDENT_PASSWORD,
};
