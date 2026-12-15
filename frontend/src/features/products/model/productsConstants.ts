export const PAGE_SIZE = 12;
export const SEARCH_MAX_LENGTH = 80;
export const NAME_LENGTH = { min: 3, max: 80 } as const;
export const MAX_PRICE = 1_000_000_000;
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const MAX_IMAGE_MB = 5;
export const MAX_IMAGE_BYTES = MAX_IMAGE_MB * 1024 * 1024;
export const MAX_PAGE = 10_000;
