import { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Menu, MenuItem } from "@mui/material";
import { Link } from "react-router-dom";

export default function NavBar() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: 1300 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Gestión de Usuarios
        </Typography>

        {/* Botón de Inicio */}
        <Button color="inherit" component={Link} to="/">
          Inicio
        </Button>

        {/* Menú Desplegable de Usuarios */}
        <Button color="inherit" onClick={handleMenuOpen}>
          Usuarios
        </Button>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem component={Link} to="/usuarios" onClick={handleMenuClose}>
            Buscar Usuario
          </MenuItem>
          <MenuItem component={Link} to="/create" onClick={handleMenuClose}>
            Crear Usuario
          </MenuItem>
          
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
