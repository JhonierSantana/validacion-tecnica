import { type Category, CategoryIcon } from "@features/categories";
import ImageIcon from "@mui/icons-material/ImageOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { PriceTag } from "./PriceTag";

interface ProductCardProps {
  name: string;
  category?: Category;
  price?: number;
  imageUrl?: string;
}

const imageSx = {
  display: "block",
  width: "100%",
  aspectRatio: "4 / 3",
  objectFit: "cover",
  "@media (prefers-reduced-motion: no-preference)": {
    transition: "transform 300ms ease-out",
  },
};

export function ProductCard({
  name,
  category,
  price,
  imageUrl,
}: ProductCardProps) {
  return (
    <Card
      component="article"
      variant="outlined"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        "@media (prefers-reduced-motion: no-preference)": {
          transition: "transform 200ms ease-out, box-shadow 200ms ease-out",
          "&:hover": { transform: "translateY(-2px)" },
          "&:hover img": { transform: "scale(1.03)" },
        },
      }}
    >
      <Box sx={{ position: "relative", overflow: "hidden" }}>
        {imageUrl ? (
          <Box
            component="img"
            src={imageUrl}
            alt={name}
            loading="lazy"
            sx={imageSx}
          />
        ) : (
          <Box
            sx={{
              ...imageSx,
              display: "grid",
              placeItems: "center",
              bgcolor: "background.default",
            }}
          >
            <ImageIcon fontSize="large" sx={{ color: "text.secondary" }} />
          </Box>
        )}
      </Box>
      <CardContent
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 0.75,
          p: 2,
          pt: 0,
          "&:last-child": { pb: 2 },
        }}
      >
        <Box sx={{ alignSelf: "flex-start", mt: -2.25 }}>
          <PriceTag amount={price} />
        </Box>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            wordBreak: "break-word",
          }}
        >
          {name}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            mt: "auto",
            color: "text.secondary",
          }}
        >
          <CategoryIcon
            slug={category?.slug}
            color="primary"
            sx={{ fontSize: 16 }}
          />
          {category?.name ?? "Categoría"}
        </Typography>
      </CardContent>
    </Card>
  );
}
