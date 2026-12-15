import { useSearchParams } from 'react-router';
import { MAX_PAGE, SEARCH_MAX_LENGTH } from '../model/productsConstants';

const PARAMS = {
  search: 'q',
  categoryId: 'categoria',
  page: 'pagina',
} as const;

const toPositiveInt = (value: string | null) => {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : undefined;
};

export function useCatalogFilters() {
  const [params, setParams] = useSearchParams();

  const update = (changes: Partial<Record<keyof typeof PARAMS, string | number>>) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.delete(PARAMS.page);
        for (const [key, value] of Object.entries(changes)) {
          const param = PARAMS[key as keyof typeof PARAMS];
          if (value) next.set(param, String(value));
          else next.delete(param);
        }
        return next;
      },
      { replace: true, flushSync: true },
    );
  };

  return {
    search: (params.get(PARAMS.search) ?? '').slice(0, SEARCH_MAX_LENGTH),
    categoryId: toPositiveInt(params.get(PARAMS.categoryId)),
    page: Math.min(toPositiveInt(params.get(PARAMS.page)) ?? 1, MAX_PAGE),
    setSearch: (search: string) => update({ search }),
    setCategory: (categoryId?: number) => update({ categoryId: categoryId ?? '' }),
    setPage: (page: number) => update({ page }),
    clear: () => setParams({}, { replace: true }),
  };
}
