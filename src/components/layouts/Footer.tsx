import React from "react";
import { Box, Container, Typography, Stack, Link, IconButton } from "@mui/material";

import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: "8px",
        py: 2,
        borderTop: "1px solid #e5e7eb",
        backgroundColor: "#fff",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Your Company. All rights reserved.
          </Typography>

          <Stack direction="row" spacing={3}>
            <Link href="#" underline="hover" color="text.secondary">
              About
            </Link>
            <Link href="#" underline="hover" color="text.secondary">
              Contact
            </Link>
            <Link href="#" underline="hover" color="text.secondary">
              Privacy Policy
            </Link>
          </Stack>

          <Stack direction="row" spacing={2}>
            <IconButton size="small">
              <FacebookIcon fontSize="small" />
            </IconButton>
            <IconButton size="small">
              <TwitterIcon fontSize="small" />
            </IconButton>
            <IconButton size="small">
              <LinkedInIcon fontSize="small" />
            </IconButton>
            <IconButton size="small">
              <InstagramIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
