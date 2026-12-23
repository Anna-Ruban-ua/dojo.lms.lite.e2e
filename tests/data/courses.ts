import { faker } from '@faker-js/faker';

export type Course = {
  title: string;
  description: string;
  category: string;
  published: boolean;
};

export type Chapter = {
  title: string;
  notes: string;
  video_url: string;
  homework: string;
  published: boolean;
};

export type Exercise = {
  title: string;
  kind: 'QUIZ' | 'CODE';
  prompt: string;
  options: string[];
  answer: number;
  starter: string;
  tests: { input: unknown[]; expected: unknown }[];
};

export type HomeworkStatus = 'PENDING' | 'REVISION' | 'ACCEPTED';

export type HomeworkSubmission = {
  id: string;
  content: string;
  status: HomeworkStatus;
  feedback: string;
};

export type HomeworkReview = {
  status: Exclude<HomeworkStatus, 'PENDING'>;
  feedback: string;
};

export type Quiz = Exercise & { kind: 'QUIZ' };
export type CodeExercise = Exercise & { kind: 'CODE' };

const suffix = () => `${Date.now()}${faker.string.alphanumeric(4)}`;

export const buildCourse = (overrides?: Partial<Course>): Course => {
  return {
    title: faker.book.title() + `-${suffix()}`,
    description: faker.lorem.paragraph(),
    category: faker.book.genre(),
    published: true,
    ...overrides,
  };
};

export const buildChapter = (overrides?: Partial<Chapter>): Chapter => {
  return {
    title: faker.book.title() + `-${suffix()}`,
    notes: faker.lorem.sentence(),
    video_url: faker.internet.url(),
    homework: faker.lorem.sentence(),
    published: true,
    ...overrides,
  };
};

export const buildQuiz = (
  overrides?: Partial<Omit<Exercise, 'kind'>>,
): Quiz => {
  const options = faker.helpers.uniqueArray(() => faker.word.noun(), 4);
  return {
    title: faker.lorem.words(3) + `-${suffix()}`,
    kind: 'QUIZ',
    prompt: faker.lorem.sentence(),
    options,
    answer: faker.number.int({ max: options.length - 1 }),
    starter: '',
    tests: [],
    ...overrides,
  };
};

export const sumSolution = 'function solve(a, b) {\n  return a + b;\n}';

export const buildCodeExercise = (
  overrides?: Partial<Omit<Exercise, 'kind'>>,
): CodeExercise => {
  return {
    title: faker.lorem.words(3) + `-${suffix()}`,
    kind: 'CODE',
    prompt: 'Implement solve(a, b) that returns the sum of a and b.',
    options: [],
    answer: 0,
    starter: 'function solve(a, b) {\n  // your code\n}',
    tests: [
      { input: [1, 2], expected: 3 },
      { input: [-1, 1], expected: 0 },
    ],
    ...overrides,
  };
};

export const correctOption = (quiz: Quiz): string => {
  const option = quiz.options[quiz.answer];
  if (option === undefined) throw new Error('quiz answer is out of options');
  return option;
};

export const wrongOption = (quiz: Quiz): string => {
  const option = quiz.options.find((_, index) => index !== quiz.answer);
  if (option === undefined) throw new Error('quiz has no wrong option');
  return option;
};

export const buildHomeworkAnswer = (): string => faker.lorem.sentences(2);

export const buildReviewFeedback = (): string => faker.lorem.sentence();
