import { type UserData } from '@data';

type InvalidSignUpRow = {
  testId: string;
  title: string;
  overrides: Partial<UserData>;
  field: 'nameInput' | 'emailInput' | 'passwordInput';
  reason: 'typeMismatch' | 'tooShort';
};

export const invalidSignUpRows: InvalidSignUpRow[] = [
  {
    testId: 'E2E-0103',
    title: 'email without @ is rejected',
    overrides: { email: 'student.example.com' },
    field: 'emailInput',
    reason: 'typeMismatch',
  },
  {
    testId: 'E2E-0104',
    title: 'password shorter than 8 characters is rejected',
    overrides: { password: '1234567' },
    field: 'passwordInput',
    reason: 'tooShort',
  },
  {
    testId: 'E2E-0105',
    title: 'one-letter name is rejected',
    overrides: { name: 'A' },
    field: 'nameInput',
    reason: 'tooShort',
  },
];

type ProtectedPageRow = {
  testId: string;
  path: string;
};

export const protectedPageRows: ProtectedPageRow[] = [
  { testId: 'E2E-0205', path: '/dashboard' },
  { testId: 'E2E-0206', path: '/admin/courses' },
];
