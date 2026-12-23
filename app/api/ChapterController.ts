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

  async updateChapter(courseId: string, chapterId: string, chapter: Chapter) {
    const response = await this.request.patch(
      `/api/courses/${courseId}/chapters/${chapterId}`,
      { data: chapter },
    );

    expect(response.status(), 'chapter should be updated').toBe(200);
  }

  async deleteChapter(courseId: string, chapterId: string) {
    const response = await this.request.delete(
      `/api/courses/${courseId}/chapters/${chapterId}`,
    );

    expect(response.status(), 'chapter should be deleted').toBe(200);
  }

  async reorderChapters(courseId: string, ids: string[]) {
    const response = await this.request.post(
      `/api/courses/${courseId}/chapters/reorder`,
      { data: { ids } },
    );

    expect(response.status(), 'chapters should be reordered').toBe(200);
  }
}
