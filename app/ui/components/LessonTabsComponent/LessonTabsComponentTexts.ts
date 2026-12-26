export const LessonTab = {
  notes: 'Конспект',
  video: 'Відео',
  homework: 'ДЗ',
  exercises: 'Вправи',
} as const;

export type LessonTab = (typeof LessonTab)[keyof typeof LessonTab];
