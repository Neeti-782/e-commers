import { Box, Typography, Button, Container, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #0d0d0d 0%, #2b2b2b 100%)",
        color: "#fff",
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.2fr 0.8fr" },
            gap: 4,
            alignItems: "center",
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{ color: "#8d8d8d", letterSpacing: 2, mb: 1 }}
            >
              New Arrivals
            </Typography>
            <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>
              Discover Your Style
            </Typography>
            <Typography variant="h6" sx={{ color: "#d0d0d0", mb: 4, maxWidth: 520 }}>
              Explore the latest trends in fashion, electronics, and home essentials.
              Shop premium products with curated collections, exclusive offers,
              and fast delivery.
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: "#fff",
                color: "#111",
                px: 4,
                py: 1.5,
                textTransform: "none",
                boxShadow: "0 12px 30px rgba(255,255,255,0.12)",
              }}
              onClick={() => navigate("/products")}
            >
              Shop Now
            </Button>
          </Box>

          <Paper
            elevation={10}
            sx={{
              bgcolor: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(18px)",
              border: "1px solid rgba(255,255,255,0.12)",
              p: 3,
              minHeight: 320,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: "#a9a9a9" }}>
                Editor’s Pick
              </Typography>
              <Typography
                variant="caption"
                sx={{ bgcolor: "#0f172a", px: 2, py: 0.5, borderRadius: 2 , color: "#fff", fontWeight: 700 }}
              >
                Trending
              </Typography>
            </Box>
            <Box
              sx={{
                borderRadius: 4,
                bgcolor: "rgba(255,255,255,0.08)",
                p: 3,
                minHeight: 170,
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  height: 180,
                  borderRadius: 4,
                  background: "linear-gradient(135deg, #4f46e5, #ec4899)",
                  position: "relative",
                }}
              >
                <Box
                  component="span"
                  sx={{
                    position: "absolute",
                    right: 16,
                    bottom: 16,
                    bgcolor: "rgba(255,255,255,0.18)",
                    px: 2,
                    py: 1,
                    borderRadius: 3,
                    fontWeight: 700,
                  }}
                >
                  Smart Watch
                </Box>
              </Box>
            </Box>
            <Box sx={{ mt: 3 }}>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>
                Premium comfort, redefining your everyday look.
              </Typography>
              <Typography sx={{ color: "#c7c7c7" }}>
                Shop now and get free delivery on orders above $80.
              </Typography>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
