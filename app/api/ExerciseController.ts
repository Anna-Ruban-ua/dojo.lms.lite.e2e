import { type APIRequestContext, expect } from '@playwright/test';
import { type CodeExercise, type Exercise, type Quiz } from '@data';

type ExerciseIdResponse = { id: string };

export class ExerciseController {
  constructor(private readonly request: APIRequestContext) {}

  async createQuiz(
    courseId: string,
    chapterId: string,
    quiz: Quiz,
  ): Promise<ExerciseIdResponse> {
    return this.createExercise(courseId, chapterId, quiz);
  }

  async createCodeExercise(
    courseId: string,
    chapterId: string,
    exercise: CodeExercise,
  ): Promise<ExerciseIdResponse> {
    return this.createExercise(courseId, chapterId, exercise);
  }

  private async createExercise(
    courseId: string,
    chapterId: string,
    exercise: Exercise,
  ): Promise<ExerciseIdResponse> {
    const response = await this.request.post(
      `/api/courses/${courseId}/chapters/${chapterId}/exercises`,
      { data: exercise },
    );

    expect(response.status(), 'exercise should be created').toBe(201);

    return response.json();
  }
}
