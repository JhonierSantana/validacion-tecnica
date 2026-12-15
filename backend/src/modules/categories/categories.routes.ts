import { Router } from 'express';
import { categoriesController } from './categories.controller';

export const categoriesRouter = Router().get('/', categoriesController.list);
