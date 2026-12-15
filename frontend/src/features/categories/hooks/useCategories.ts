import { useAppDispatch, useAppSelector } from '@app/store/hooks';
import { useCallback, useEffect } from 'react';
import { fetchCategories } from '../store/categoriesActions';

export function useCategories() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.categories);
  const load = useCallback(() => {
    dispatch(fetchCategories(undefined));
  }, [dispatch]);

  useEffect(load, [load]);

  return { categories: items, hasFailed: status === 'failed', retry: load };
}
