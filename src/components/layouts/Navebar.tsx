import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Badge,
  InputBase,
} from "@mui/material";
import { ShoppingCart, Menu, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const cartCount = useSelector((state: RootState) => state.cart.totalCount);

  const handleSearch = () => {
    if (!search.trim()) return;
    navigate(`/products?search=${encodeURIComponent(search)}`);
  };

  return (
    <>
      <AppBar position="sticky" sx={{ bgcolor: "#111", px: 2 }}>
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
            <IconButton
              sx={{ display: { xs: "block", md: "none" }, color: "#fff" }}
              onClick={() => setOpen(true)}
            >
              <Menu />
            </IconButton>

            <Typography
              variant="h5"
              sx={{ fontSize: { xs: "18px", md: "24px" }, fontWeight: "bold" }}
            >
              Shop
            </Typography>
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 4,
            }}
          >
            <Link style={linkStyle} to="/">
              Home
            </Link>
            <Link style={linkStyle} to="/products">
              Shop
            </Link>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              bgcolor: "#fff",
              px: 2,
              py: 0.5,
              borderRadius: 2,
              width: { xs: "120px", sm: "200px", md: "300px" },
            }}
          >
            <IconButton onClick={handleSearch}>
              <Search size={18} />
            </IconButton>

            <InputBase
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              sx={{ ml: 1, width: "100%" }}
            />
          </Box>

          <IconButton sx={{ color: "#fff" }} component={Link} to="/cart">
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250 }}>
          <List>
            <ListItem
              component={Link}
              to="/"
              onClick={() => setOpen(false)}
              sx={{ cursor: "pointer" }}
            >
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem
              component={Link}
              to="/products"
              onClick={() => setOpen(false)}
              sx={{ cursor: "pointer" }}
            >
              <ListItemText primary="Shop" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}

const linkStyle = {
  color: "#fff",
  fontSize: "16px",
  fontWeight: 500,
  textDecoration: "none",
};
