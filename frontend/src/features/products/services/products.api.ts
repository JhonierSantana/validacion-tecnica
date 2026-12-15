import { PRODUCTS_ENDPOINTS } from '@shared/api/endpoints';
import { httpClient } from '@shared/api/httpClient';
import { PAGE_SIZE } from '../model/productsConstants';
import type { NewProduct, Product, ProductsPage, ProductsQuery } from '../model/types';

export const fetchProductsRequest = async (query: ProductsQuery, signal?: AbortSignal) =>
  (
    await httpClient.get<ProductsPage>(PRODUCTS_ENDPOINTS.base, {
      params: { ...query, search: query.search || undefined, limit: PAGE_SIZE },
      signal,
    })
  ).data;

export const createProductRequest = async ({ name, price, categoryId, image }: NewProduct) => {
  const form = new FormData();
  form.append('name', name);
  form.append('price', String(price));
  form.append('categoryId', String(categoryId));
  form.append('image', image);
  return (
    await httpClient.post<Product>(PRODUCTS_ENDPOINTS.base, form, {
      timeout: 120_000,
    })
  ).data;
};
