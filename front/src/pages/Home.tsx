import { Container, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container sx={{ textAlign: "center", mt: 5 }}>
      <Typography variant="h3" gutterBottom>
        Bienvenido a la Gestión de Usuarios 
      </Typography>
      <Typography variant="h6" gutterBottom>
        Selecciona una opción en el menú superior o usa los botones abajo.
      </Typography>
      <Box sx={{ mt: 4 }}>
        <Button variant="contained" color="primary" component={Link} to="/usuarios" sx={{ mr: 2 }}>
          Ver Usuarios
        </Button>
        <Button variant="outlined" color="secondary" component={Link} to="/create">
          Crear Usuario
        </Button>
      </Box>
    </Container>
  );
}
