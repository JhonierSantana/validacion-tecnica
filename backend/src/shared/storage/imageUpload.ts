import type { RequestHandler } from "express";
import { fileTypeFromBuffer } from "file-type";
import multer from "multer";
import { HttpError } from "../http/HttpError";

export const MAX_IMAGE_MB = 5;
const MAX_BYTES = MAX_IMAGE_MB * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_BYTES, files: 1, fields: 10 },
}).single("image");

export const imageUpload: RequestHandler = (req, res, next) => {
  upload(req, res, (error: unknown) => {
    if (!error || error instanceof multer.MulterError) return next(error);
    next(new HttpError(400, "No pudimos leer el formulario"));
  });
};

/** Checks the file content, not the client-provided name or mime type. */
export async function detectImageExtension(file: Buffer): Promise<string> {
  const type = await fileTypeFromBuffer(file);
  if (!type || !ALLOWED_MIME.has(type.mime)) {
    throw new HttpError(400, "La foto debe ser JPG, PNG o WEBP");
  }
  return type.ext;
}
