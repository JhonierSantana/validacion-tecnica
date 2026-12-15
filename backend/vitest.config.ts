import { defineConfig } from 'vitest/config';

// Tests use their own database and upload folder, never the development ones.
const testEnv = { DATABASE_URL: 'file:./test.db', UPLOAD_DIR: 'uploads/test' };

export default defineConfig({
  test: { env: testEnv, globalSetup: './tests/globalSetup.ts', include: ['tests/**/*.test.ts'] },
});
