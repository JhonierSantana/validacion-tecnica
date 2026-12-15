import type { RootState } from '@app/store';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { extractApiError } from '@shared/lib/apiErrors';
import { fetchCategoriesRequest } from '../services/categories.api';

export const fetchCategories = createAsyncThunk(
  'categories/fetch',
  async (_: undefined, { rejectWithValue }) => {
    try {
      return await fetchCategoriesRequest();
    } catch (error) {
      return rejectWithValue(extractApiError(error));
    }
  },
  {
    condition: (_, { getState }) => {
      const { status } = (getState() as RootState).categories;
      return status === 'idle' || status === 'failed';
    },
  },
);
