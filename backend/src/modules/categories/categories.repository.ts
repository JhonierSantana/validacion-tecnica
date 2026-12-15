import { prisma } from '../../shared/db/prisma';

export const categoriesRepository = {
  findAll: () => prisma.category.findMany({ orderBy: { name: 'asc' } }),
  findById: (id: number) => prisma.category.findUnique({ where: { id } }),
};
