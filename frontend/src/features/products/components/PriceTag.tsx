import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { formatCOP } from '@shared/lib/format';

const NOTCH_PX = 14;

/** Price as the cardboard tag of a market stall, with its eyelet: the catalog's signature. */
export function PriceTag({ amount }: { amount?: number }) {
  return (
    // The shadow lives here: `clip-path` on the tag would cut its own `box-shadow`.
    <Box
      sx={{
        filter: ({ palette }) => `drop-shadow(0 2px 3px ${alpha(palette.text.primary, 0.28)})`,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'baseline',
          gap: 0.5,
          pl: 3.5,
          pr: 1.75,
          py: 0.75,
          bgcolor: 'secondary.main',
          color: 'secondary.contrastText',
          boxShadow: ({ palette }) => `inset 0 -3px 0 ${palette.secondary.dark}`,
          clipPath: `polygon(${NOTCH_PX}px 0, 100% 0, 100% 100%, ${NOTCH_PX}px 100%, 0 50%)`,
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 13,
            top: '50%',
            width: 6,
            height: 6,
            mt: '-4px',
            borderRadius: '50%',
            bgcolor: 'secondary.dark',
          },
        }}
      >
        <Typography
          component="span"
          sx={{
            fontSize: '1.25rem',
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.01em',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {amount ? formatCOP(amount) : '$ —'}
        </Typography>
        <Typography variant="caption" component="span" sx={{ fontWeight: 700, opacity: 0.75 }}>
          COP
        </Typography>
      </Box>
    </Box>
  );
}
