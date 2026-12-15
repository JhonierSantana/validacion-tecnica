import { readFile } from 'node:fs/promises';
import { productsService } from '../src/modules/products/products.service';
import { prisma } from '../src/shared/db/prisma';

// Sample catalog for local use. Photo credits: ./demo/CREDITS.md
const PRODUCTS = [
  { photo: 'audifonos', name: 'Audífonos de diadema', price: 135000, slug: 'tecnologia' },
  { photo: 'panela', name: 'Panela campesina', price: 6500, slug: 'alimentos' },
  { photo: 'ruana', name: 'Ruana bordada a mano', price: 95000, slug: 'moda' },
  { photo: 'sombrero', name: 'Sombrero vueltiao', price: 120000, slug: 'moda' },
  { photo: 'mochila', name: 'Mochila wayúu', price: 185000, slug: 'artesanias' },
  { photo: 'cafe', name: 'Café en grano 500 g', price: 28000, slug: 'alimentos' },
];

// Only fills an empty catalog, so it never mixes with real products.
if ((await prisma.product.count()) === 0) {
  for (const { photo, slug, ...product } of PRODUCTS) {
    const { id: categoryId } = await prisma.category.findUniqueOrThrow({ where: { slug } });
    const image = await readFile(new URL(`./demo/${photo}.jpg`, import.meta.url));
    await productsService.create({ ...product, categoryId }, image);
  }
}

await prisma.$disconnect();
