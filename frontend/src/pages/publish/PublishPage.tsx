import { ProductForm, usePublishing } from '@features/products';
import CloseIcon from '@mui/icons-material/CloseRounded';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { PATHS } from '@shared/lib/paths';
import { useId } from 'react';
import { useLocation, useNavigate } from 'react-router';

/** `/publicar` opens over the catalog, so it keeps its own link and the back button closes it. */
export function PublishPage() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const titleId = useId();
  const publishing = usePublishing();
  // Closing mid-upload would invite a second post of the same product.
  const close = () => {
    if (!publishing) navigate({ pathname: PATHS.catalog, search });
  };

  return (
    <Dialog
      open
      fullWidth
      maxWidth="md"
      fullScreen={fullScreen}
      aria-labelledby={titleId}
      // A stray click outside must not throw away what was typed.
      onClose={(_, reason) => reason !== 'backdropClick' && close()}
    >
      <DialogTitle
        id={titleId}
        variant="h2"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        Publique su producto
        <IconButton
          aria-label="Cerrar"
          onClick={close}
          disabled={publishing}
          sx={{ width: 44, height: 44 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <ProductForm />
      </DialogContent>
    </Dialog>
  );
}
