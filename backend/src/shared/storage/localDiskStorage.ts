import { randomUUID } from 'node:crypto';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { env } from '../../config/env';
import type { FileStorage } from './storage';

export const UPLOADS_ROUTE = '/uploads';

export const localDiskStorage: FileStorage = {
  async save(file, extension) {
    const fileName = `${randomUUID()}.${extension}`;
    await mkdir(env.UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(env.UPLOAD_DIR, fileName), file);
    return `${UPLOADS_ROUTE}/${fileName}`;
  },
  async remove(url) {
    await rm(path.join(env.UPLOAD_DIR, path.basename(url)), { force: true });
  },
};
