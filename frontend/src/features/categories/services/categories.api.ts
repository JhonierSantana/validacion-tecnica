import { CATEGORIES_ENDPOINTS } from '@shared/api/endpoints';
import { httpClient } from '@shared/api/httpClient';
import type { Category } from '../model/types';

export const fetchCategoriesRequest = async () =>
  (await httpClient.get<Category[]>(CATEGORIES_ENDPOINTS.base)).data;
