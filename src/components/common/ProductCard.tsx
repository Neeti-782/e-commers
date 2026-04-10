import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function ProductCard({ product }: any) {
  const imageUrl =
    product.thumbnail ||
    (Array.isArray(product.images) && product.images.length > 0
      ? product.images[0]
      : undefined) ||
    "https://source.unsplash.com/500x500/?product";

  return (
    <Card
      sx={{
        height: "100%",
        minHeight: 360,
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        overflow: "hidden",
        boxShadow: 1,
        transition: "transform 0.3s ease, boxShadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 6,
        },
      }}
    >
      <Link
        to={`/products/${product.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <CardMedia
          component="img"
          image={imageUrl}
          alt={product.title}
          sx={{ width: "100%", height: 220, objectFit: "cover" }}
        />
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>
            {product.title}
          </Typography>
          <Typography color="text.secondary">${product.price}</Typography>
        </CardContent>
      </Link>
    </Card>
  );
}
