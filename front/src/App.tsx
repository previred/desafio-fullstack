import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import UserList from "./components/UserList";
import UserCreate from "./pages/UserCreate";
import UserEdit from "./pages/UserEdit";
import { Container, Box } from "@mui/material";

export default function App() {
  return (
    <Router>
    <NavBar />
    {/* Espacio para que el contenido no quede oculto detrás del NavBar */}
    <Box sx={{ mt: 8 }}>
      <Container>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usuarios" element={<UserList />} />
          <Route path="/create" element={<UserCreate />} />
          <Route path="/edit/:id" element={<UserEdit />} />
        </Routes>
      </Container>
    </Box>
  </Router>
  );
} 
