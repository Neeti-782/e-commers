import { Box, Typography, Chip, Container, Card, CardContent } from "@mui/material";
import { useGetProductsQuery } from "../../api/productApi";
import { useMemo } from "react";

type Product = {
  id: number;
  title: string;
  thumbnail?: string;
  price: number;
  category: string;
  description: string;
};

export default function FeaturedProducts() {
  const { data, isLoading } = useGetProductsQuery({
    limit: 8,
    skip: 0,
  });

  const products = useMemo<Product[]>(() => data?.products || [], [data]);

  if (isLoading) return <div>Loading...</div>;

  return (
    <Box component="section" sx={{ py: { xs: 4, md: 8 }, backgroundColor: "#fff" }}>
      <Container maxWidth="lg">
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Featured Products
        </Typography>

        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
          }}
        >
          {products.map((product) => (
            <Card
              key={product.id}
              sx={{
                height: "100%",
                minHeight: 360,
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                overflow: "hidden",
                boxShadow: 1,
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 6,
                },
              }}
            >
              <Box
                component="img"
                src={product.thumbnail || `https://source.unsplash.com/500x400/?${encodeURIComponent(product.title)}`}
                alt={product.title}
                sx={{ width: "100%", height: 220, objectFit: "cover" }}
              />

              <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", p: 2 }}>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }} noWrap>
                    {product.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 1 }} noWrap>
                    {product.description}
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontWeight: 700 }}>
                    ₹{product.price}
                  </Typography>
                </Box>

                <Chip
                  label={product.category}
                  size="small"
                  sx={{ mt: 2, textTransform: "capitalize", bgcolor: "#f4f4ff" }}
                />
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}