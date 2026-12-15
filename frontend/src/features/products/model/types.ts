import type { Category } from '@features/categories';

export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  category: Category;
  createdAt: string;
}

export interface ProductsPage {
  items: Product[];
  total: number;
  page: number;
  limit: number;
}

export interface ProductsQuery {
  search?: string;
  categoryId?: number;
  page: number;
}

export interface NewProduct {
  name: string;
  price: number;
  categoryId: number;
  image: File;
}
