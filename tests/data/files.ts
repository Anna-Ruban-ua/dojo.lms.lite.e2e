import { faker } from '@faker-js/faker';
import { uniqueSuffix } from '@utils';

export type FileData = {
  name: string;
  mimeType: string;
  buffer: Buffer;
};

export const maxFileSize = 5 * 1024 * 1024;

export const buildTextFile = (overrides?: Partial<FileData>): FileData => ({
  name: `notes-${uniqueSuffix()}.txt`,
  mimeType: 'text/plain',
  buffer: Buffer.from(faker.lorem.paragraphs(3)),
  ...overrides,
});

export const buildFileOfSize = (
  size: number,
  overrides?: Partial<FileData>,
): FileData => buildTextFile({ buffer: Buffer.alloc(size, 'a'), ...overrides });
