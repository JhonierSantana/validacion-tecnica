import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  /** `h1` when this block is the whole page. */
  headingLevel?: 'h1' | 'h2';
}

/** Global "nothing to show" block: what happened and what to do next. */
export function EmptyState(props: EmptyStateProps) {
  const { icon, title, description, action, headingLevel = 'h2' } = props;
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 1,
        py: 8,
        px: 2,
      }}
    >
      <Box aria-hidden sx={{ display: 'flex', color: 'primary.main', '& svg': { fontSize: 56 } }}>
        {icon}
      </Box>
      <Typography variant="h2" component={headingLevel}>
        {title}
      </Typography>
      <Typography sx={{ color: 'text.secondary', maxWidth: 420 }}>{description}</Typography>
      {action && <Box sx={{ mt: 2 }}>{action}</Box>}
    </Box>
  );
}
