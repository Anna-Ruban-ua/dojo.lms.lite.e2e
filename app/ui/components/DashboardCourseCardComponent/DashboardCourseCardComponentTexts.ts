export const CourseProgressStatus = {
  completed: 'Завершено',
  inProgress: 'У процесі',
} as const;

export const completedChaptersText = (completed: number, total: number) =>
  `Завершено розділів: ${completed} / ${total}`;
