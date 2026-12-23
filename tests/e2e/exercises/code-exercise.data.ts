import { buildCodeExercise } from '@data';

const { starter } = buildCodeExercise();

type CodeSolutionRow = {
  testId: string;
  title: string;
  code: string;
  result: 'result' | 'error';
  expected: string;
  codeAfterReload: string;
  solved: boolean;
};

export const runnerTimeout = 10_000;

export const codeSolutionRows: CodeSolutionRow[] = [
  {
    testId: 'E2E-0801',
    title: 'correct solution passes all tests',
    code: 'function solve(a, b) {\n  return a + b;\n}',
    result: 'result',
    expected: '✓ Тест 1\n✓ Тест 2',
    codeAfterReload: 'function solve(a, b) {\n  return a + b;\n}',
    solved: true,
  },
  {
    testId: 'E2E-0802',
    title: 'wrong answer shows expected and actual values',
    code: 'function solve(a, b) {\n  return a * b;\n}',
    result: 'result',
    expected:
      '✗ Тест 1: очікується 3, отримано 2\n✗ Тест 2: очікується 0, отримано -1',
    codeAfterReload: 'function solve(a, b) {\n  return a * b;\n}',
    solved: false,
  },
  {
    testId: 'E2E-0803',
    title: 'syntax error shows the JavaScript error and is not saved',
    code: 'function solve(a, b) {\n  return a + ;\n}',
    result: 'error',
    expected: "Unexpected token ';'",
    codeAfterReload: starter,
    solved: false,
  },
  {
    testId: 'E2E-0804',
    title: 'code without solve asks to declare it and is not saved',
    code: 'function sum(a, b) {\n  return a + b;\n}',
    result: 'error',
    expected: 'Оголосіть функцію solve',
    codeAfterReload: starter,
    solved: false,
  },
  {
    testId: 'E2E-0805',
    title: 'infinite loop stops after 5 seconds and is not saved',
    code: 'function solve() {\n  while (true) {}\n}',
    result: 'error',
    expected: 'Час виконання перевищено (5 секунд)',
    codeAfterReload: starter,
    solved: false,
  },
];
