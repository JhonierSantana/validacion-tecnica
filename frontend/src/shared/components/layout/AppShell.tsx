import AddIcon from '@mui/icons-material/AddRounded';
import StorefrontIcon from '@mui/icons-material/StorefrontRounded';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { alpha } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { PATHS } from '@shared/lib/paths';
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router';

export function AppShell() {
  const { search } = useLocation();

  return (
    <>
      <Box
        component="header"
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          borderBottom: ({ palette }) => `1px solid ${alpha(palette.common.black, 0.25)}`,
        }}
      >
        <Container
          maxWidth="lg"
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.5 }}
        >
          <Box
            component={Link}
            to={PATHS.catalog}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              minHeight: 44,
              color: 'inherit',
              textDecoration: 'none',
              '&:focus-visible': { outlineColor: 'secondary.main' },
            }}
          >
            <StorefrontIcon sx={{ color: 'secondary.main' }} />
            <Typography variant="h2" component="span">
              Market
            </Typography>
          </Box>
          <Button
            component={Link}
            to={{ pathname: PATHS.publish, search }}
            variant="contained"
            color="secondary"
            startIcon={<AddIcon />}
            sx={{ '&:focus-visible': { outlineColor: 'common.white' } }}
          >
            Publicar producto
          </Button>
        </Container>
      </Box>
      <Container component="main" maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Outlet />
      </Container>
      <ScrollRestoration />
    </>
  );
}
