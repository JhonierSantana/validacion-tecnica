import { createSlice } from '@reduxjs/toolkit';
import type { RequestStatus } from '@shared/lib/requestStatus';
import type { Product } from '../model/types';
import { createProduct, fetchProducts } from './productsActions';

interface ProductsState {
  items: Product[];
  total: number;
  status: RequestStatus;
  error: string | null;
  requestId: string | null;
  revision: number;
  publishing: boolean;
}

const initialState: ProductsState = {
  items: [],
  total: 0,
  status: 'idle',
  error: null,
  requestId: null,
  revision: 0,
  publishing: false,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createProduct.pending, (state) => {
        state.publishing = true;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.publishing = false;
        state.revision += 1;
      })
      .addCase(createProduct.rejected, (state) => {
        state.publishing = false;
      })
      .addCase(fetchProducts.pending, (state, { meta }) => {
        state.status = 'loading';
        state.error = null;
        state.requestId = meta.requestId;
      })
      .addCase(fetchProducts.fulfilled, (state, { meta, payload }) => {
        if (meta.requestId !== state.requestId) return;
        state.status = 'succeeded';
        state.items = payload.items;
        state.total = payload.total;
      })
      .addCase(fetchProducts.rejected, (state, { meta, payload }) => {
        if (meta.requestId !== state.requestId || meta.aborted) return;
        state.status = 'failed';
        state.error = payload as string;
      });
  },
});

export const productsReducer = productsSlice.reducer;
