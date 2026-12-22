import { buildChapter, buildCourse } from '@data';

type AdminMutationRow = {
  testId: string;
  title: string;
  method: 'POST' | 'PATCH' | 'DELETE';
  path: (courseId: string) => string;
  data?: object;
};

export const adminMutationRows: AdminMutationRow[] = [
  {
    testId: 'E2E-0303',
    title: 'create course',
    method: 'POST',
    path: () => '/api/courses',
    data: buildCourse(),
  },
  {
    testId: 'E2E-0304',
    title: 'update course',
    method: 'PATCH',
    path: (courseId) => `/api/courses/${courseId}`,
    data: buildCourse(),
  },
  {
    testId: 'E2E-0305',
    title: 'delete course',
    method: 'DELETE',
    path: (courseId) => `/api/courses/${courseId}`,
  },
  {
    testId: 'E2E-0306',
    title: 'create chapter',
    method: 'POST',
    path: (courseId) => `/api/courses/${courseId}/chapters`,
    data: buildChapter(),
  },
  {
    testId: 'E2E-0307',
    title: 'grant course access',
    method: 'POST',
    path: (courseId) => `/api/courses/${courseId}/students`,
    data: { email: 'student@dojo.test' },
  },
];
