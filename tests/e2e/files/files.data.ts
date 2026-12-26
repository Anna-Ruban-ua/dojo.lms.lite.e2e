import { AttachmentMessage } from '@texts';
import {
  buildFileOfSize,
  buildTextFile,
  type FileData,
  maxFileSize,
} from '@data';

type InvalidUploadRow = {
  testId: string;
  title: string;
  file: FileData;
  expected: string;
};

export const invalidUploadRows: InvalidUploadRow[] = [
  {
    testId: 'E2E-1103',
    title: 'executable file is rejected by type',
    file: buildTextFile({
      name: 'setup.exe',
      mimeType: 'application/octet-stream',
    }),
    expected: AttachmentMessage.invalidType,
  },
  {
    testId: 'E2E-1104',
    title: 'empty file is rejected by size',
    file: buildFileOfSize(0),
    expected: AttachmentMessage.invalidSize,
  },
  {
    testId: 'E2E-1105',
    title: 'file over 5 MB is rejected by size',
    file: buildFileOfSize(maxFileSize + 1),
    expected: AttachmentMessage.invalidSize,
  },
];
