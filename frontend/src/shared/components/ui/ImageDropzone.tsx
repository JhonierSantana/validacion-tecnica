import PhotoIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
import Box from '@mui/material/Box';
import FormHelperText from '@mui/material/FormHelperText';
import Typography from '@mui/material/Typography';
import { visuallyHidden } from '@mui/utils';
import { type DragEvent, type Ref, useId } from 'react';

interface ImageDropzoneProps {
  accept: readonly string[];
  title: string;
  hint: string;
  fileName?: string;
  error?: string;
  inputRef?: Ref<HTMLInputElement>;
  onSelect: (file: File) => void;
}

export function ImageDropzone(props: ImageDropzoneProps) {
  const { accept, title, hint, fileName, error, inputRef, onSelect } = props;
  const errorId = useId();

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) onSelect(file);
  };

  return (
    <div>
      <Box
        component="label"
        onDragOver={(event: DragEvent) => event.preventDefault()}
        onDrop={handleDrop}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0.5,
          p: 3,
          textAlign: 'center',
          cursor: 'pointer',
          bgcolor: 'background.paper',
          border: '2px dashed',
          borderColor: error ? 'error.main' : 'divider',
          borderRadius: 1,
          transition: 'border-color 150ms ease-out',
          '&:hover': { borderColor: 'primary.main' },
          '&:focus-within': { borderColor: 'primary.main', borderStyle: 'solid' },
        }}
      >
        <PhotoIcon color="primary" fontSize="large" />
        <Typography sx={{ fontWeight: 700, wordBreak: 'break-word' }}>
          {fileName ?? title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {fileName ? 'Toque para cambiarla' : hint}
        </Typography>
        <Box
          component="input"
          type="file"
          ref={inputRef}
          accept={accept.join(',')}
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) onSelect(file);
          }}
          sx={visuallyHidden}
        />
      </Box>
      {error && (
        <FormHelperText error id={errorId} role="alert">
          {error}
        </FormHelperText>
      )}
    </div>
  );
}
