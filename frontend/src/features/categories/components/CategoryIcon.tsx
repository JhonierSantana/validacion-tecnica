import CategoryFallbackIcon from '@mui/icons-material/CategoryRounded';
import CheckroomIcon from '@mui/icons-material/CheckroomRounded';
import DevicesIcon from '@mui/icons-material/DevicesRounded';
import HomeIcon from '@mui/icons-material/HomeRounded';
import PaletteIcon from '@mui/icons-material/PaletteRounded';
import RestaurantIcon from '@mui/icons-material/RestaurantRounded';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccerRounded';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import type { ElementType } from 'react';

// Keyed by the category slug the API returns; a new category falls back to a generic icon.
const ICONS: Record<string, ElementType> = {
  alimentos: RestaurantIcon,
  artesanias: PaletteIcon,
  deportes: SportsSoccerIcon,
  hogar: HomeIcon,
  moda: CheckroomIcon,
  tecnologia: DevicesIcon,
};

export function CategoryIcon({ slug, ...props }: { slug?: string } & SvgIconProps) {
  const Icon = (slug && ICONS[slug]) || CategoryFallbackIcon;
  return <Icon aria-hidden {...props} />;
}
