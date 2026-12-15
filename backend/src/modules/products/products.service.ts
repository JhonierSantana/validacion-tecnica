import { HttpError } from "../../shared/http/HttpError";
import { detectImageExtension } from "../../shared/storage/imageUpload";
import { localDiskStorage as storage } from "../../shared/storage/localDiskStorage";
import { categoriesService } from "../categories/categories.service";
import { productsRepository } from "./products.repository";
import type { CreateProductInput, ListProductsQuery } from "./products.schemas";

export const productsService = {
  async list(query: ListProductsQuery) {
    const { items, total } = await productsRepository.findPage(query);
    return { items, total, page: query.page, limit: query.limit };
  },

  async getById(id: number) {
    const product = await productsRepository.findById(id);
    if (!product) throw new HttpError(404, "Producto no encontrado");
    return product;
  },

  async create(input: CreateProductInput, image: Buffer) {
    const extension = await detectImageExtension(image);
    await categoriesService.assertExists(input.categoryId);
    const imageUrl = await storage.save(image, extension);
    try {
      return await productsRepository.create({ ...input, imageUrl });
    } catch (error) {
      await storage.remove(imageUrl);
      throw error;
    }
  },
};
