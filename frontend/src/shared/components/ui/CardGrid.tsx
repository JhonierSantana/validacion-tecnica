import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import type { ReactNode } from 'react';

const gridSx = {
  display: 'grid',
  gap: 2,
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
};

export function CardGrid({ children, dimmed }: { children: ReactNode; dimmed?: boolean }) {
  return (
    <Box sx={{ ...gridSx, opacity: dimmed ? 0.6 : 1, transition: 'opacity 150ms' }}>{children}</Box>
  );
}

/** Global loading placeholder with the same layout as the loaded cards. */
export function CardGridSkeleton({ label }: { label: string }) {
  return (
    <Box sx={gridSx} role="status" aria-label={label}>
      {['a', 'b', 'c', 'd'].map((key) => (
        <Skeleton key={key} variant="rounded" height={300} />
      ))}
    </Box>
  );
}
