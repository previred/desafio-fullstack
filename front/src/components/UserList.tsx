import { useState } from "react";
import { getUsers, getUserByRut, deleteUser, updateUser } from "../api/api";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, Paper, Container, Typography, TextField, Box } from "@mui/material";

interface User {
  id: number;
  nombres: string;
  apellidos: string;
  correo_electronico: string;
  rut: string;
  dv: string;
  fecha_nacimiento: string;
}

export default function UserList() {
  const [searchRut, setSearchRut] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);


  const isValidRut = (rut: string) => /^\d{7,8}-[0-9Kk]$/.test(rut);

  // Buscar usuario por RUT o traer todos los usuarios si el campo está vacío
  const handleSearch = async () => {
    if (!searchRut.trim()) {
      try {
        const response = await getUsers();
        setFilteredUsers(response.data);
      } catch (error) {
        alert(" Error al cargar la lista de usuarios.");
      }
      return;
    }

    if (!isValidRut(searchRut)) {
      alert(" Ingrese un RUT válido en formato 12345678-9.");
      return;
    }

    try {
      const response = await getUserByRut(searchRut);
      setFilteredUsers([response.data]);
    } catch (error) {
      alert(" Usuario no encontrado.");
      setFilteredUsers([]);
    }
  };


  const handleDelete = async (rut: string) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este usuario?")) {
      return;
    }

    try {
      await deleteUser(rut);
      alert(" Usuario eliminado correctamente");
      handleSearch();
    } catch (error: any) {
      alert(` Error: ${error.response?.data?.message || "Error inesperado"}`);
    }
  };

  // Función para iniciar la edición
  const handleEdit = (user: User) => {
    setEditingUser({ ...user }); // Clonar el usuario seleccionado
  };

  // Función para manejar cambios en los inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field: keyof User) => {
    if (editingUser) {
      setEditingUser({ ...editingUser, [field]: e.target.value });
    }
  };

  // Función para guardar cambios
  const handleSave = async () => {
    if (!editingUser) return;

    try {
      await updateUser(editingUser);
      alert(" Usuario actualizado correctamente");
      setEditingUser(null);
      handleSearch(); // Recargar la lista de usuarios
    } catch (error: any) {
      alert(` Error: ${error.response?.data?.message || "Error inesperado"}`);
    }
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom sx={{ mt: 4 }}>
        Gestión de Usuarios
      </Typography>

      {/* Controles: Buscar por RUT */}
      <Paper elevation={3} sx={{ padding: 2, marginBottom: 3 }}>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <TextField
            label="Buscar por RUT (Ej: 12345678-9)"
            variant="outlined"
            size="small"
            value={searchRut}
            onChange={(e) => setSearchRut(e.target.value)}
          />
          <Button variant="outlined" color="secondary" onClick={handleSearch}>
            Buscar
          </Button>
        </Box>
      </Paper>

      {/* Lista de usuarios */}
      <Paper elevation={3} sx={{ padding: 2 }}>
        <Typography variant="h6">Lista de Usuarios</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Nombre</strong></TableCell>
              <TableCell><strong>Apellido</strong></TableCell>
              <TableCell><strong>RUT</strong></TableCell>
              <TableCell><strong>Fecha de Nacimiento</strong></TableCell>
              <TableCell><strong>Correo</strong></TableCell>
              <TableCell><strong>Acciones</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  {/* Si el usuario está en edición, muestra los inputs */}
                  {editingUser?.id === user.id ? (
                    <>
                      <TableCell>
                        <TextField 
                          size="small" 
                          value={editingUser.nombres} 
                          onChange={(e) => handleChange(e, "nombres")} 
                        />
                      </TableCell>
                      <TableCell>
                        <TextField 
                          size="small" 
                          value={editingUser.apellidos} 
                          onChange={(e) => handleChange(e, "apellidos")} 
                        />
                      </TableCell>
                      <TableCell>{user.rut}</TableCell>
                      <TableCell>
                        <TextField 
                          size="small" 
                          type="date" 
                          value={editingUser.fecha_nacimiento} 
                          onChange={(e) => handleChange(e, "fecha_nacimiento")} 
                        />
                      </TableCell>
                      <TableCell>
                        <TextField 
                          size="small" 
                          value={editingUser.correo_electronico} 
                          onChange={(e) => handleChange(e, "correo_electronico")} 
                        />
                      </TableCell>
                      <TableCell>
                        <Button onClick={handleSave} variant="contained" color="success" sx={{ mr: 1 }}>
                          Guardar
                        </Button>
                        <Button onClick={() => setEditingUser(null)} variant="contained" color="warning">
                          Cancelar
                        </Button>
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell>{user.nombres}</TableCell>
                      <TableCell>{user.apellidos}</TableCell>
                      <TableCell>{user.rut}</TableCell>
                      <TableCell>{user.fecha_nacimiento}</TableCell>
                      <TableCell>{user.correo_electronico}</TableCell>
                      <TableCell>
                        <Button onClick={() => handleEdit(user)} variant="contained" color="primary" sx={{ mr: 1 }}>
                          Editar
                        </Button>
                        <Button onClick={() => handleDelete(user.rut)} variant="contained" color="error">
                          Eliminar
                        </Button>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">No hay usuarios disponibles.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}
