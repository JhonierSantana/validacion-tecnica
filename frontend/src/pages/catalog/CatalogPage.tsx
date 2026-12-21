import { ProductFilters, ProductGrid } from "@features/products";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Outlet } from "react-router";

export function CatalogPage() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography variant="h1">¿Qué estás buscando?</Typography>
        <ProductFilters />
      </Box>
      <section aria-label="Productos">
        <ProductGrid />
      </section>
      <Outlet />
    </Box>
  );
}
