import type { ErrorRequestHandler, RequestHandler } from 'express';
import multer from 'multer';
import { z } from 'zod';
import { MAX_IMAGE_MB } from '../storage/imageUpload';
import { HttpError } from './HttpError';

export const notFound: RequestHandler = () => {
  throw new HttpError(404, 'Recurso no encontrado');
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof z.ZodError) {
    res
      .status(400)
      .json({ message: 'Datos inválidos', details: z.flattenError(error).fieldErrors });
    return;
  }
  if (error instanceof multer.MulterError) {
    const tooLarge = error.code === 'LIMIT_FILE_SIZE';
    res.status(tooLarge ? 413 : 400).json({
      message: tooLarge
        ? `La foto no puede pesar más de ${MAX_IMAGE_MB} MB`
        : 'Archivo no permitido',
    });
    return;
  }
  if (error instanceof HttpError) {
    res.status(error.status).json({ message: error.message });
    return;
  }
  // Errors raised by Express/body parsers carry their own client status.
  if (typeof error?.status === 'number' && error.status < 500) {
    res.status(error.status).json({ message: 'Solicitud inválida' });
    return;
  }
  console.error(error);
  res.status(500).json({ message: 'Algo salió mal. Intente de nuevo.' });
};
