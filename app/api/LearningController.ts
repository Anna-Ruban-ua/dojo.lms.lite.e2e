import { type APIRequestContext, expect } from '@playwright/test';

export type HomeworkStatus = 'PENDING' | 'REVISION' | 'ACCEPTED';

export type HomeworkSubmission = {
  id: string;
  content: string;
  status: HomeworkStatus;
  feedback: string;
};

type ChapterResponse = { submission: HomeworkSubmission | null };

export class LearningController {
  constructor(private readonly request: APIRequestContext) {}

  async markChapterRead(courseId: string, chapterId: string, done = true) {
    const response = await this.request.post(
      `/api/courses/${courseId}/chapters/${chapterId}/progress`,
      { data: { done } },
    );

    expect(response.status(), 'chapter progress should be saved').toBe(200);
  }

  async answerQuiz(
    courseId: string,
    chapterId: string,
    exerciseId: string,
    answer: number,
  ): Promise<{ passed: boolean }> {
    return this.submitAttempt(courseId, chapterId, exerciseId, { answer });
  }

  async submitCode(
    courseId: string,
    chapterId: string,
    exerciseId: string,
    code: string,
    passed: boolean,
  ): Promise<{ passed: boolean }> {
    return this.submitAttempt(courseId, chapterId, exerciseId, {
      code,
      passed,
    });
  }

  async submitHomework(courseId: string, chapterId: string, content: string) {
    const response = await this.request.post(
      `/api/courses/${courseId}/chapters/${chapterId}/homework`,
      { data: { content } },
    );

    expect(response.status(), 'homework should be submitted').toBe(200);
  }

  async homeworkSubmission(
    courseId: string,
    chapterId: string,
  ): Promise<HomeworkSubmission> {
    const response = await this.request.get(
      `/api/courses/${courseId}/chapters/${chapterId}`,
    );

    expect(response.status(), 'chapter should be returned').toBe(200);
    const { submission }: ChapterResponse = await response.json();
    if (!submission) throw new Error('homework submission should exist');

    return submission;
  }

  private async submitAttempt(
    courseId: string,
    chapterId: string,
    exerciseId: string,
    data: object,
  ): Promise<{ passed: boolean }> {
    const response = await this.request.post(
      `/api/courses/${courseId}/chapters/${chapterId}/exercises/${exerciseId}/attempt`,
      { data },
    );

    expect(response.status(), 'exercise attempt should be saved').toBe(200);

    return response.json();
  }
}
