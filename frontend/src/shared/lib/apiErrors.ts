import { isAxiosError } from 'axios';

const FALLBACK = 'El servidor no responde. Verifique que la API esté encendida e intente de nuevo.';

/** Returns the API message (already in Spanish) or a generic one. */
export const extractApiError = (error: unknown): string =>
  isAxiosError<{ message?: string }>(error)
    ? (error.response?.data?.message ?? FALLBACK)
    : FALLBACK;
