import { readdir } from 'node:fs/promises';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '../src/app';
import { prisma } from '../src/shared/db/prisma';

// Smallest valid PNG (1x1 pixel).
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);

const categoryIds: Record<string, number> = {};

beforeAll(async () => {
  const { body } = await request(app).get('/api/categories').expect(200);
  for (const category of body) categoryIds[category.slug] = category.id;
});

afterAll(() => prisma.$disconnect());

const publish = (name: string, slug: string, price = '15000', image: Buffer = PNG) =>
  request(app)
    .post('/api/products')
    .field('name', name)
    .field('price', price)
    .field('categoryId', String(categoryIds[slug]))
    .attach('image', image, 'foto.png');

const namesFor = async (query: object) => {
  const { body } = await request(app).get('/api/products').query(query).expect(200);
  return body.items.map((item: { name: string }) => item.name);
};

describe('products API', () => {
  it('registers a product, stores its photo and reads it back', async () => {
    const { body } = await publish('Café de la sierra', 'alimentos', '28000').expect(201);

    expect(body).toMatchObject({ name: 'Café de la sierra', price: 28000 });
    expect(body.category.slug).toBe('alimentos');
    expect(body).not.toHaveProperty('searchName');
    await request(app).get(`/api/products/${body.id}`).expect(200);
    await request(app).get(body.imageUrl).expect(200).expect('Content-Type', 'image/png');
  });

  it('searches by name ignoring accents and case', async () => {
    expect(await namesFor({ search: 'CAFE' })).toEqual(['Café de la sierra']);
  });

  it('searches and filters by category, newest first', async () => {
    await publish('Mochila wayúu', 'artesanias', '180000').expect(201);
    await publish('Ruana boyacense', 'moda', '95000').expect(201);

    expect(await namesFor({ search: 'artesanías' })).toEqual(['Mochila wayúu']);
    expect(await namesFor({ categoryId: categoryIds.moda })).toEqual(['Ruana boyacense']);
    expect(await namesFor({ categoryId: categoryIds.moda, search: 'café' })).toEqual([]);
    expect(await namesFor({ limit: 1 })).toEqual(['Ruana boyacense']);
    expect(await namesFor({ limit: 1, page: 2 })).toEqual(['Mochila wayúu']);
  });

  it('rejects invalid data without saving anything', async () => {
    const before = await readdir('uploads/test');

    const invalid = await publish('ab', 'hogar', '-5').expect(400);
    expect(Object.keys(invalid.body.details)).toEqual(['name', 'price']);
    await publish('Sin foto válida', 'hogar', '1000', Buffer.from('not an image')).expect(400);
    await publish('Categoría rara', 'nope').expect(400);
    await publish('Foto enorme', 'hogar', '1000', Buffer.alloc(6 * 1024 * 1024)).expect(413);
    await request(app).post('/api/products').expect(400);

    expect(await readdir('uploads/test')).toEqual(before);
  });

  it('treats SQL wildcards as plain text', async () => {
    expect(await namesFor({ search: '%' })).toEqual([]);
    expect(await namesFor({ search: 'caf_' })).toEqual([]);
  });

  it('answers 400 to a broken multipart body', async () => {
    await request(app)
      .post('/api/products')
      .set('Content-Type', 'multipart/form-data')
      .send('x')
      .expect(400);
  });

  it('answers 404 for unknown products and routes', async () => {
    await request(app).get('/api/products/999999').expect(404);
    await request(app).get('/api/nope').expect(404);
  });
});
