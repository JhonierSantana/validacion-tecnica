import { app } from './app';
import { env } from './config/env';
import { prisma } from './shared/db/prisma';

const server = app.listen(env.PORT, (error) => {
  if (error) throw error;
  console.log(`API lista en http://localhost:${env.PORT}`);
});

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    server.close(() => {
      void prisma.$disconnect();
    });
  });
}
