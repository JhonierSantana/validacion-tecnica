import type { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../shared/db/prisma";
import { normalizeText } from "../../shared/lib/text";
import type { CreateProductInput, ListProductsQuery } from "./products.schemas";

const withCategory = {
  omit: { searchName: true },
  include: { category: true },
} satisfies Prisma.ProductDefaultArgs;

function toWhere({
  search,
  categoryId,
}: ListProductsQuery): Prisma.ProductWhereInput {
  const term = search ? normalizeText(search) : "";
  return {
    categoryId,
    ...(term && {
      OR: [
        { searchName: { contains: term } },
        { category: { slug: { contains: term } } },
      ],
    }),
  };
}

export const productsRepository = {
  async findPage(query: ListProductsQuery) {
    const where = toWhere(query);
    const [items, total] = await prisma.$transaction([
      prisma.product.findMany({
        ...withCategory,
        where,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (query.page - 1) * query.limit,
        take: query.limit,
      }),
      prisma.product.count({ where }),
    ]);
    return { items, total };
  },
  findById: (id: number) =>
    prisma.product.findUnique({ ...withCategory, where: { id } }),
  create: (data: CreateProductInput & { imageUrl: string }) =>
    prisma.product.create({
      ...withCategory,
      data: { ...data, searchName: normalizeText(data.name) },
    }),
};
