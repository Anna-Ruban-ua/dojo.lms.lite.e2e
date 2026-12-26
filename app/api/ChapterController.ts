import { type APIRequestContext, expect } from '@playwright/test';
import { type Chapter } from '@data';

type ChapterIdResponse = { id: string };

export class ChapterController {
  constructor(private readonly request: APIRequestContext) {}

  async createChapter(
    courseId: string,
    chapter: Chapter,
  ): Promise<ChapterIdResponse> {
    const response = await this.request.post(
      `/api/courses/${courseId}/chapters`,
      { data: chapter },
    );

    expect(response.status(), 'chapter should be created').toBe(201);

    return response.json();
  }
}
