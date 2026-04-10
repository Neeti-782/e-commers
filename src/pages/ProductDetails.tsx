import { useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "../api/productApi";
import {
  Box,
  Typography,
  Button,
  Chip,
  Rating,
  Divider,
} from "@mui/material";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { addItem } from "../store/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { data, isLoading } = useGetProductByIdQuery(Number(id));

  if (isLoading || !data) return <div>Loading...</div>;

  const image =
    data.thumbnail ||
    (Array.isArray(data.images) && data.images.length > 0 ? data.images[0] : undefined) ||
    "https://source.unsplash.com/600x600/?product";

  return (
    <Box
      sx={{
        px: { xs: 2, md: 6 },
        py: { xs: 3, md: 6 },
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "420px 1fr" },
          gap: { xs: 3, md: 6 },
          alignItems: "start",
        }}
      >
        <Box>
          <Box
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              bgcolor: "#f5f5f5",
              height: 400, 
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={image}
              alt={data.title}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </Box>

          <Box sx={{ mt: 2 }}>
            <Chip
              label={data.stock > 0 ? "In Stock" : "Out of Stock"}
              color={data.stock > 0 ? "success" : "error"}
            />
          </Box>
        </Box>

        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "22px", md: "28px" },
              mb: 2,
            }}
          >
            {data.title}
          </Typography>

          <Typography sx={{ color: "text.secondary", mb: 2 }}>
            {data.brand} • {data.category}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Rating value={data.rating || 4} precision={0.5} readOnly />
            <Typography sx={{ ml: 1, color: "text.secondary" }}>
              ({data.rating || 4})
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              ${data.price}
            </Typography>

            {data.discountPercentage && (
              <Typography
                sx={{
                  textDecoration: "line-through",
                  color: "gray",
                }}
              >
                $
                {Math.round(
                  data.price / (1 - data.discountPercentage / 100)
                )}
              </Typography>
            )}

            {data.discountPercentage && (
              <Chip
                label={`${Math.round(data.discountPercentage)}% OFF`}
                color="success"
                size="small"
              />
            )}
          </Box>

          <Typography
            sx={{
              color: "text.secondary",
              lineHeight: 1.8,
              mb: 4,
            }}
          >
            {data.description}
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
              <Button
              variant="contained"
              size="large"
              sx={{ px: 4, textTransform: "none" }}
              onClick={() =>
                dispatch(
                  addItem({
                    id: data.id,
                    title: data.title,
                    price: data.price,
                    thumbnail: data.thumbnail || data.images?.[0],
                  }),
                )
              }
            >
              Add to Cart
            </Button>

            <Button
              variant="outlined"
              size="large"
              sx={{ px: 4, textTransform: "none" }}
            >
              Buy Now
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}