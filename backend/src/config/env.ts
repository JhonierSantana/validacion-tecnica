import { existsSync } from 'node:fs';
import { z } from 'zod';

if (existsSync('.env')) process.loadEnvFile('.env');

export const env = z
  .object({
    PORT: z.coerce.number().int().positive().default(3000),
    DATABASE_URL: z.string().default('file:./dev.db'),
    UPLOAD_DIR: z.string().default('uploads'),
  })
  .parse(process.env);
