import { Router } from 'express';
import { imageUpload } from '../../shared/storage/imageUpload';
import { productsController } from './products.controller';

export const productsRouter = Router()
  .get('/', productsController.list)
  .get('/:id', productsController.getById)
  .post('/', imageUpload, productsController.create);
