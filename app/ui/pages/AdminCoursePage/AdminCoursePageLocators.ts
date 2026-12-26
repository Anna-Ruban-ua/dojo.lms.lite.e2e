import { type Locator } from '@playwright/test';
import { BaseLocator } from '../BaseLocator';

export const AdminCourseMessage = {
  deleteConfirm: 'Видалити курс і всі його дані?',
  studentNotFound: 'Користувача з таким email не знайдено',
  revokeConfirm: (email: string) =>
    `Відкликати доступ для ${email.toLowerCase()}?`,
  participants: (count: number) => `Учасники (${count})`,
} as const;

export const AttachmentMessage = {
  invalidType: 'Дозволено PDF, TXT, MD, CSV, JSON, PNG, JPG, ZIP',
  invalidSize: 'Файл має бути від 1 байта до 5 MB',
} as const;

export class AdminCoursePageLocators extends BaseLocator {
  readonly courseHeader: Locator = this.page.getByRole('heading', { level: 1 });
  readonly settingsForm: Locator = this.page.locator('form').filter({
    has: this.page.getByRole('button', { name: 'Зберегти курс' }),
  });
  readonly deleteButton: Locator = this.page.getByRole('button', {
    name: 'Видалити курс',
  });
  readonly chaptersPanel: Locator = this.page.locator('section.panel').filter({
    has: this.page.getByRole('heading', { name: 'Розділи', exact: true }),
  });
  readonly chapterLinks: Locator = this.chaptersPanel
    .getByRole('listitem')
    .getByRole('link');
  readonly studentForm: Locator = this.page.locator('form').filter({
    has: this.page.getByRole('button', { name: 'Додати учасника' }),
  });
  readonly studentEmailInput: Locator =
    this.studentForm.getByLabel('Email студента');
  readonly addStudentButton: Locator = this.studentForm.getByRole('button', {
    name: 'Додати учасника',
  });
  readonly studentFormSuccess: Locator = this.studentForm.getByRole('status');
  readonly studentFormError: Locator = this.studentForm.getByRole('alert');
  readonly participantsHeader: Locator = this.page.getByRole('heading', {
    name: /^Учасники/,
  });

  readonly moveUpButton = (title: string): Locator =>
    this.page.getByRole('button', { name: `↑ ${title}`, exact: true });

  readonly moveDownButton = (title: string): Locator =>
    this.page.getByRole('button', { name: `↓ ${title}`, exact: true });

  readonly studentRowByEmail = (email: string): Locator =>
    this.page.getByRole('listitem').filter({
      has: this.page.getByText(email.toLowerCase(), { exact: true }),
    });

  readonly revokeButton = (email: string): Locator =>
    this.studentRowByEmail(email).getByRole('button', {
      name: 'Відкликати доступ',
    });

  readonly submission = (email: string, chapterTitle: string): Locator =>
    this.page
      .getByRole('group')
      .filter({
        has: this.page.getByText(email.toLowerCase(), { exact: true }),
      })
      .filter({ hasText: chapterTitle });
  readonly materialsPanel: Locator = this.page.locator('section.panel').filter({
    has: this.page.getByRole('heading', {
      name: 'Матеріали курсу',
      exact: true,
    }),
  });
  readonly uploadForm: Locator = this.page.locator('form').filter({
    has: this.page.getByRole('button', { name: 'Додати файл' }),
  });
  readonly fileInput: Locator = this.uploadForm.getByLabel('Файл до 5 MB');
  readonly uploadButton: Locator = this.uploadForm.getByRole('button', {
    name: 'Додати файл',
  });
  readonly uploadError: Locator = this.uploadForm.getByRole('alert');
  readonly attachmentLinks: Locator = this.materialsPanel
    .getByRole('listitem')
    .getByRole('link');

  readonly attachmentLink = (name: string): Locator =>
    this.materialsPanel.getByRole('link', { name, exact: true });
}
