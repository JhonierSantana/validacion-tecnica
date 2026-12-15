import { createSlice } from '@reduxjs/toolkit';
import type { RequestStatus } from '@shared/lib/requestStatus';
import type { Category } from '../model/types';
import { fetchCategories } from './categoriesActions';

const initialState: { items: Category[]; status: RequestStatus } = { items: [], status: 'idle' };

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.items = payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export const categoriesReducer = categoriesSlice.reducer;
