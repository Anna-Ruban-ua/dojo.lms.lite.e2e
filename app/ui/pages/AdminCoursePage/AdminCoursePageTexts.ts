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
