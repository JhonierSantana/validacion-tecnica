import { execSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const env = { ...process.env, DATABASE_URL: 'file:./test.db' };
const clean = () => {
  for (const target of ['test.db', 'uploads/test'])
    rmSync(target, { recursive: true, force: true });
};

export default function setup() {
  clean();
  for (const command of ['prisma generate', 'prisma migrate deploy', 'prisma db seed']) {
    execSync(`pnpm exec ${command}`, { env, stdio: 'ignore' });
  }
  return clean;
}
