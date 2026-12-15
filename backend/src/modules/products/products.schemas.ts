import { z } from 'zod';

const id = z.coerce.number().int().positive();

export const createProductSchema = z.object({
  name: z.string().trim().min(3, 'Mínimo 3 letras').max(80, 'Máximo 80 letras'),
  price: z.coerce
    .number()
    .int('Sin decimales')
    .positive('Debe ser mayor a cero')
    .max(1_000_000_000, 'Precio demasiado alto'),
  categoryId: id,
});

export const listProductsSchema = z.object({
  search: z.string().trim().max(80).optional(),
  categoryId: id.optional(),
  page: z.coerce.number().int().positive().max(10_000).default(1),
  limit: z.coerce.number().int().positive().max(48).default(12),
});

export const productIdSchema = z.object({ id });

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type ListProductsQuery = z.infer<typeof listProductsSchema>;
