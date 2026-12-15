import { useAppSelector } from '@app/store/hooks';
import { CategoriesError, CategoryIcon, useCategories } from '@features/categories';
import AllIcon from '@mui/icons-material/GridViewRounded';
import SearchIcon from '@mui/icons-material/SearchRounded';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import { alpha } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useCatalogFilters } from '../hooks/useCatalogFilters';
import { SEARCH_MAX_LENGTH } from '../model/productsConstants';

export function ProductFilters() {
  const { categories } = useCategories();
  const { search, categoryId, setSearch, setCategory } = useCatalogFilters();
  const { total, status } = useAppSelector((state) => state.products);
  const options = [{ id: undefined, name: 'Todo', slug: undefined }, ...categories];

  return (
    <Box component="search" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        type="search"
        variant="filled"
        hiddenLabel
        placeholder="Buscar por nombre o categoría"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        fullWidth
        sx={{
          '& .MuiFilledInput-root': {
            borderRadius: 2,
            bgcolor: ({ palette }) => alpha(palette.text.primary, 0.05),
            '&:hover, &.Mui-focused': {
              bgcolor: ({ palette }) => alpha(palette.text.primary, 0.08),
            },
            '&.Mui-focused': { outline: '2px solid', outlineColor: 'primary.main' },
          },
        }}
        slotProps={{
          htmlInput: {
            maxLength: SEARCH_MAX_LENGTH,
            'aria-label': 'Buscar por nombre o categoría',
          },
          input: {
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
      />
      <CategoriesError />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          role="group"
          aria-label="Categorías"
          sx={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            gap: 1,
            overflowX: 'auto',
            p: 0.5,
            m: -0.5,
            scrollbarWidth: 'thin',
          }}
        >
          {options.map((option) => {
            const selected = option.id === categoryId;
            return (
              <Chip
                key={option.name}
                label={option.name}
                icon={option.slug ? <CategoryIcon slug={option.slug} /> : <AllIcon />}
                color={selected ? 'primary' : 'default'}
                variant={selected ? 'filled' : 'outlined'}
                aria-pressed={selected}
                onClick={() => setCategory(option.id)}
                sx={{
                  flexShrink: 0,
                  '& .MuiChip-icon': { color: selected ? 'inherit' : 'primary.main' },
                }}
              />
            );
          })}
        </Box>
        {status === 'succeeded' && total > 0 && (
          <Typography
            role="status"
            variant="body2"
            sx={{ flexShrink: 0, color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}
          >
            {total === 1 ? '1 producto' : `${total} productos`}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
