import { createAsyncThunk } from '@reduxjs/toolkit';
import { extractApiError } from '@shared/lib/apiErrors';
import type { NewProduct, ProductsQuery } from '../model/types';
import { createProductRequest, fetchProductsRequest } from '../services/products.api';

export const fetchProducts = createAsyncThunk(
  'products/fetch',
  async (query: ProductsQuery, { rejectWithValue, signal }) => {
    try {
      return await fetchProductsRequest(query, signal);
    } catch (error) {
      return rejectWithValue(extractApiError(error));
    }
  },
);

export const createProduct = createAsyncThunk(
  'products/create',
  async (product: NewProduct, { rejectWithValue }) => {
    try {
      return await createProductRequest(product);
    } catch (error) {
      return rejectWithValue(extractApiError(error));
    }
  },
);
