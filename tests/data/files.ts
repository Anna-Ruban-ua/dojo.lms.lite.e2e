import { faker } from '@faker-js/faker';

export type FileData = {
  name: string;
  mimeType: string;
  buffer: Buffer;
};

export const maxFileSize = 5 * 1024 * 1024;

const suffix = () => `${Date.now()}${faker.string.alphanumeric(4)}`;

export const buildTextFile = (overrides?: Partial<FileData>): FileData => ({
  name: `notes-${suffix()}.txt`,
  mimeType: 'text/plain',
  buffer: Buffer.from(faker.lorem.paragraphs(3)),
  ...overrides,
});

export const buildFileOfSize = (
  size: number,
  overrides?: Partial<FileData>,
): FileData => buildTextFile({ buffer: Buffer.alloc(size, 'a'), ...overrides });
