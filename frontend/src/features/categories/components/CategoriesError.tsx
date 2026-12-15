import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { useCategories } from '../hooks/useCategories';

export function CategoriesError() {
  const { hasFailed, retry } = useCategories();
  if (!hasFailed) return null;

  return (
    <Alert
      severity="error"
      action={
        <Button color="inherit" onClick={retry}>
          Reintentar
        </Button>
      }
    >
      No pudimos cargar las categorías.
    </Alert>
  );
}
