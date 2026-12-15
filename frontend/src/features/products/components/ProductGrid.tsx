import SearchOffIcon from '@mui/icons-material/SearchOffRounded';
import StorefrontIcon from '@mui/icons-material/StorefrontRounded';
import Button from '@mui/material/Button';
import Pagination from '@mui/material/Pagination';
import { CardGrid, CardGridSkeleton } from '@shared/components/ui/CardGrid';
import { EmptyState } from '@shared/components/ui/EmptyState';
import { ErrorState } from '@shared/components/ui/ErrorState';
import { PATHS } from '@shared/lib/paths';
import { Link } from 'react-router';
import { useCatalogFilters } from '../hooks/useCatalogFilters';
import { useProducts } from '../hooks/useProducts';
import { PAGE_SIZE } from '../model/productsConstants';
import { ProductCard } from './ProductCard';

export function ProductGrid() {
  const { items, total, status, error, reload } = useProducts();
  const { search, categoryId, page, setPage, clear } = useCatalogFilters();
  const pageCount = Math.ceil(total / PAGE_SIZE);

  if (status === 'failed') {
    return <ErrorState description={error ?? 'No pudimos cargar el catálogo.'} onRetry={reload} />;
  }

  if (status !== 'succeeded' && items.length === 0) {
    return <CardGridSkeleton label="Cargando productos" />;
  }

  if (items.length === 0) {
    return search || categoryId || page > 1 ? (
      <EmptyState
        icon={<SearchOffIcon />}
        title="No encontramos nada con esa búsqueda"
        description="Pruebe con otra palabra o escoja otra categoría."
        action={
          <Button variant="outlined" onClick={clear}>
            Ver todos los productos
          </Button>
        }
      />
    ) : (
      <EmptyState
        icon={<StorefrontIcon />}
        title="Todavía no hay productos en Market"
        description="Cuando alguien publique un producto, aparecerá aquí."
        action={
          <Button component={Link} to={PATHS.publish} variant="contained">
            Publique el primero
          </Button>
        }
      />
    );
  }

  return (
    <>
      <CardGrid dimmed={status === 'loading'}>
        {items.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            category={product.category}
            price={product.price}
            imageUrl={product.imageUrl}
          />
        ))}
      </CardGrid>
      {pageCount > 1 && (
        <Pagination
          count={pageCount}
          page={page}
          color="primary"
          size="large"
          onChange={(_, value) => setPage(value)}
          sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}
        />
      )}
    </>
  );
}
