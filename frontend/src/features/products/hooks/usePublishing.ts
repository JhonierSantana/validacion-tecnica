import { useAppSelector } from '@app/store/hooks';

export const usePublishing = () => useAppSelector((state) => state.products.publishing);
