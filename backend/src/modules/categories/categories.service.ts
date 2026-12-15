import { HttpError } from '../../shared/http/HttpError';
import { categoriesRepository } from './categories.repository';

export const categoriesService = {
  list: () => categoriesRepository.findAll(),
  async assertExists(id: number) {
    if (!(await categoriesRepository.findById(id))) {
      throw new HttpError(400, 'La categoría no existe');
    }
  },
};
