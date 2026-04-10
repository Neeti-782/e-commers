import {
  Card,
  CardContent,
  Typography,
  Container,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useGetCategoriesQuery } from "../../api/productApi";
import { categoryImages } from "../../helper";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80";

export default function Categories() {
  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const navigate = useNavigate();

  if (isLoading) {
    return <Box sx={{ p: 4 }}>Loading...</Box>;
  }

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 4, md: 8 },
        backgroundColor: "#f8f8fc",
      }}
    >
      <Container maxWidth="lg">
       <Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
          Shop by Category
        </Typography>

        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridAutoRows: "1fr",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
            alignItems: "stretch",
          }}
        >
          {categories.map((cat: any) => {
            const slug = typeof cat === "string" ? cat : cat.slug;
            const name = typeof cat === "string" ? cat : cat.name || slug;

            const imageUrl =
              categoryImages[slug] ??
              `https://source.unsplash.com/500x400/?${encodeURIComponent(
                name
              )}`;

            return (
              <Box key={slug} sx={{ display: "flex", minHeight: 360 }}>
                <Card
                  onClick={() =>
                    navigate(`/products?category=${slug}`)
                  }
                  sx={{
                    cursor: "pointer",
                    width: "100%",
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
                    src={imageUrl}
                    alt={name}
                    onError={(e: any) => {
                      e.target.onerror = null;
                      e.target.src = FALLBACK_IMAGE;
                    }}
                    sx={{
                      height: 220,
                      width: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 2,
                    }}
                  >
                    <Typography
                      align="center"
                      sx={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        fontWeight: 600, 
                        textTransform: "capitalize"
                      }}
                    >
                      {name}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}