import { ErrorState } from '@shared/components/ui/ErrorState';

/** Catches render errors so the person never sees a blank screen. */
export function RouteError() {
  return (
    <ErrorState
      description="No pudimos mostrar esta página."
      onRetry={() => window.location.reload()}
    />
  );
}
