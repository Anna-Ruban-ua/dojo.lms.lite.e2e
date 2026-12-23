import { type APIRequestContext, expect } from '@playwright/test';
import { type FileData } from '@data';

type AttachmentIdResponse = { id: string };

export class AttachmentController {
  constructor(private readonly request: APIRequestContext) {}

  async uploadFile(
    courseId: string,
    file: FileData,
  ): Promise<AttachmentIdResponse> {
    const response = await this.request.post(
      `/api/courses/${courseId}/attachments`,
      { multipart: { file } },
    );

    expect(response.status(), 'file should be uploaded').toBe(201);

    return response.json();
  }
}
