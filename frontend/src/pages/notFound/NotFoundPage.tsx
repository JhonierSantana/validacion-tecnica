import SignpostIcon from '@mui/icons-material/SignpostOutlined';
import Button from '@mui/material/Button';
import { EmptyState } from '@shared/components/ui/EmptyState';
import { PATHS } from '@shared/lib/paths';
import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <EmptyState
      headingLevel="h1"
      icon={<SignpostIcon />}
      title="Esta página no existe"
      description="Puede que el enlace esté mal escrito."
      action={
        <Button component={Link} to={PATHS.catalog} variant="contained">
          Ir al catálogo
        </Button>
      }
    />
  );
}
