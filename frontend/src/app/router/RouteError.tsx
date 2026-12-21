import { ErrorState } from "@shared/components/ui/ErrorState";

export function RouteError() {
  return (
    <ErrorState
      description="No pudimos mostrar esta página."
      onRetry={() => window.location.reload()}
    />
  );
}
