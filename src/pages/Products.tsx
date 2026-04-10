import { useState } from "react";
import { TextField, Box, Typography } from "@mui/material";
import { useGetProductsQuery } from "../api/productApi";
import ProductCard from "../components/common/ProductCard";

type Product = {
  id: number;
  title: string;
  thumbnail?: string;
  price: number;
  category: string;
};

export default function Products() {
  const { data, isLoading } = useGetProductsQuery({});
  const [search, setSearch] = useState("");

  const products: Product[] = data?.products || [];
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: { xs: 3, md: 4 } }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
        Shop All Products
      </Typography>
      <TextField
        fullWidth
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3, bgcolor: "background.paper", borderRadius: 2 }}
      />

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
        {isLoading
          ? Array.from({ length: 8 }).map((_, index) => (
              <Box key={index} sx={{ height: 360, bgcolor: "#f3f3f3", borderRadius: 3 }} />
            ))
          : filtered.map((product) => (
              <Box key={product.id}>
                <ProductCard product={product} />
              </Box>
            ))}
      </Box>
    </Box>
  );
}
