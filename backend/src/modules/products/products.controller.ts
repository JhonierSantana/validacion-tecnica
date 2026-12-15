import type { RequestHandler } from 'express';
import { HttpError } from '../../shared/http/HttpError';
import { createProductSchema, listProductsSchema, productIdSchema } from './products.schemas';
import { productsService } from './products.service';

const list: RequestHandler = async (req, res) => {
  res.json(await productsService.list(listProductsSchema.parse(req.query)));
};

const getById: RequestHandler = async (req, res) => {
  res.json(await productsService.getById(productIdSchema.parse(req.params).id));
};

const create: RequestHandler = async (req, res) => {
  const input = createProductSchema.parse(req.body ?? {});
  if (!req.file) throw new HttpError(400, 'La foto es obligatoria');
  res.status(201).json(await productsService.create(input, req.file.buffer));
};

export const productsController = { list, getById, create };
