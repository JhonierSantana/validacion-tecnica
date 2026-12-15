import { prisma } from '../src/shared/db/prisma';
import { normalizeText } from '../src/shared/lib/text';

const CATEGORY_NAMES = ['Alimentos', 'Artesanías', 'Deportes', 'Hogar', 'Moda', 'Tecnología'];

for (const name of CATEGORY_NAMES) {
  const slug = normalizeText(name);
  await prisma.category.upsert({ where: { slug }, update: { name }, create: { name, slug } });
}

await prisma.$disconnect();
