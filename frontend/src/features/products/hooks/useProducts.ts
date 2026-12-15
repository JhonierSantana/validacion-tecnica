import { useAppDispatch, useAppSelector } from '@app/store/hooks';
import { useDebounce } from '@shared/hooks/useDebounce';
import { useCallback, useEffect } from 'react';
import { fetchProducts } from '../store/productsActions';
import { useCatalogFilters } from './useCatalogFilters';

export function useProducts() {
  const dispatch = useAppDispatch();
  const { search, categoryId, page } = useCatalogFilters();
  const debouncedSearch = useDebounce(search.trim());
  const products = useAppSelector((state) => state.products);

  const load = useCallback(
    () => dispatch(fetchProducts({ search: debouncedSearch, categoryId, page })),
    [dispatch, debouncedSearch, categoryId, page],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: `revision` forces a reload after publishing.
  useEffect(() => {
    const request = load();
    return () => request.abort();
  }, [load, products.revision]);

  const status = search.trim() === debouncedSearch ? products.status : 'loading';

  return { ...products, status, reload: load };
}
