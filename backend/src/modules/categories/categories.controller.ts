import type { RequestHandler } from 'express';
import { categoriesService } from './categories.service';

const list: RequestHandler = async (_req, res) => {
  res.json(await categoriesService.list());
};

export const categoriesController = { list };
