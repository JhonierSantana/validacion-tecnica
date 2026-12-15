import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { categoriesRouter } from "./modules/categories/categories.routes";
import { productsRouter } from "./modules/products/products.routes";
import { errorHandler, notFound } from "./shared/http/errorHandler";
import { UPLOADS_ROUTE } from "./shared/storage/localDiskStorage";

export const app = express()
  .use(helmet())
  .use(express.json())
  .use(UPLOADS_ROUTE, express.static(env.UPLOAD_DIR))
  .get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  })
  .use("/api/categories", categoriesRouter)
  .use("/api/products", productsRouter)
  .use(notFound)
  .use(errorHandler);
