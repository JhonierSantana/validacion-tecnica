import ErrorIcon from '@mui/icons-material/ErrorOutlineRounded';
import Button from '@mui/material/Button';
import { EmptyState } from './EmptyState';

interface ErrorStateProps {
  description: string;
  onRetry: () => void;
}

/** Global failure block, always with a way to retry. */
export function ErrorState({ description, onRetry }: ErrorStateProps) {
  return (
    <div role="alert">
      <EmptyState
        icon={<ErrorIcon />}
        title="Algo salió mal"
        description={description}
        action={
          <Button variant="contained" onClick={onRetry}>
            Intentar de nuevo
          </Button>
        }
      />
    </div>
  );
}
