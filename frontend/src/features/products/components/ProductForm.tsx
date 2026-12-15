import { CategoriesError, CategoryIcon, useCategories } from '@features/categories';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ImageDropzone } from '@shared/components/ui/ImageDropzone';
import { useObjectUrl } from '@shared/hooks/useObjectUrl';
import { formatThousands } from '@shared/lib/format';
import { Controller, useWatch } from 'react-hook-form';
import { useProductForm } from '../hooks/useProductForm';
import { IMAGE_TYPES, MAX_IMAGE_MB, NAME_LENGTH } from '../model/productsConstants';
import { ProductCard } from './ProductCard';

export function ProductForm() {
  const { categories } = useCategories();
  const { control, register, submit, formState } = useProductForm();
  const { errors, isSubmitting } = formState;
  const { image, name, price, categoryId } = useWatch({ control });
  const previewUrl = useObjectUrl(image);
  const category = categories.find((item) => item.id === categoryId);

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        alignItems: 'start',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 280px' },
      }}
    >
      <Box
        component="form"
        noValidate
        onSubmit={submit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
      >
        <Controller
          control={control}
          name="image"
          render={({ field, fieldState }) => (
            <ImageDropzone
              accept={IMAGE_TYPES}
              title="Suba la foto del producto"
              hint={`Arrástrela o tóquela aquí. JPG, PNG o WEBP, máx. ${MAX_IMAGE_MB} MB`}
              fileName={field.value?.name}
              error={fieldState.error?.message}
              inputRef={field.ref}
              onSelect={field.onChange}
            />
          )}
        />
        <TextField
          {...register('name')}
          label="Nombre del producto"
          placeholder="Ej: Café de Nariño 500 g"
          error={Boolean(errors.name)}
          helperText={errors.name?.message}
          slotProps={{ htmlInput: { maxLength: NAME_LENGTH.max } }}
        />
        <Controller
          control={control}
          name="price"
          render={({ field, fieldState }) => (
            <TextField
              label="Precio"
              inputRef={field.ref}
              value={field.value ? formatThousands(field.value) : ''}
              onBlur={field.onBlur}
              onChange={(event) => {
                // The comma starts the decimals in es-CO: ignore what follows it.
                const [pesos = ''] = event.target.value.split(',');
                const digits = pesos.replace(/\D/g, '');
                field.onChange(digits ? Number(digits) : undefined);
              }}
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message ?? 'En pesos colombianos, sin decimales'}
              slotProps={{
                htmlInput: { inputMode: 'numeric' },
                input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
              }}
            />
          )}
        />
        <Controller
          control={control}
          name="categoryId"
          render={({ field, fieldState }) => (
            <TextField
              select
              label="Categoría"
              inputRef={field.ref}
              value={field.value ?? ''}
              onBlur={field.onBlur}
              onChange={(event) => field.onChange(Number(event.target.value))}
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
            >
              {categories.map((option) => (
                <MenuItem key={option.id} value={option.id} sx={{ gap: 1.5 }}>
                  <CategoryIcon slug={option.slug} color="primary" fontSize="small" />
                  {option.name}
                </MenuItem>
              ))}
            </TextField>
          )}
        />
        <CategoriesError />
        <Button type="submit" variant="contained" size="large" loading={isSubmitting}>
          Publicar
        </Button>
      </Box>
      <Box component="aside" aria-label="Vista previa">
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
          Así se verá en el catálogo
        </Typography>
        <ProductCard
          name={name || 'Nombre del producto'}
          category={category}
          price={price}
          imageUrl={previewUrl}
        />
      </Box>
    </Box>
  );
}
