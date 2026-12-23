import { type APIRequestContext, expect } from '@playwright/test';
import { type Course } from '@data';

type CourseIdResponse = { id: string };

export class CourseController {
  constructor(private readonly request: APIRequestContext) {}

  async createCourse(course: Course): Promise<CourseIdResponse> {
    const response = await this.request.post('/api/courses', {
      data: course,
    });

    expect(response.status(), 'course should be created').toBe(201);

    return response.json();
  }

  async updateCourse(courseId: string, course: Course) {
    const response = await this.request.patch(`/api/courses/${courseId}`, {
      data: course,
    });

    expect(response.status(), 'course should be updated').toBe(200);
  }

  async deleteCourse(courseId: string) {
    const response = await this.request.delete(`/api/courses/${courseId}`);

    expect(response.status(), 'course should be deleted').toBe(200);
  }

  async deleteCourseIfExists(courseId: string) {
    const response = await this.request.delete(`/api/courses/${courseId}`);

    expect([200, 404], 'course should be deleted or already gone').toContain(
      response.status(),
    );
  }

  async enroll(courseId: string) {
    const response = await this.request.post(`/api/courses/${courseId}/enroll`);

    expect(response.status(), 'user should be enrolled').toBe(200);
  }

  async addStudent(courseId: string, email: string) {
    const response = await this.request.post(
      `/api/courses/${courseId}/students`,
      { data: { email } },
    );

    expect(response.status(), 'student should be added').toBe(200);
  }

  async revokeStudent(courseId: string, email: string) {
    const response = await this.request.delete(
      `/api/courses/${courseId}/students`,
      { data: { email } },
    );

    expect(response.status(), 'student access should be revoked').toBe(200);
  }
}
