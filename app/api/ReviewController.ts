import { type APIRequestContext, expect } from '@playwright/test';

export type HomeworkReview = {
  status: 'ACCEPTED' | 'REVISION';
  feedback: string;
};

export class ReviewController {
  constructor(private readonly request: APIRequestContext) {}

  async reviewHomework(
    courseId: string,
    submissionId: string,
    review: HomeworkReview,
  ) {
    const response = await this.request.patch(
      `/api/courses/${courseId}/reviews/${submissionId}`,
      { data: review },
    );

    expect(response.status(), 'homework review should be saved').toBe(200);
  }
}
