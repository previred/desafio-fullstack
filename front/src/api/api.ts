import axios from "axios";

const API_URL = "http://localhost:8080/api/usuarios";

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

export const getUsers = () => api.get("/obtener/all");
export const getUserByRut = (rut: string) => api.get(`/obtener/${rut}`);
export const createUser = (user: any) => api.post("/crear", user);
export const updateUser = (user: any) => api.put(`actualizar`, user);
export const deleteUser = (rut: String) => api.delete(`/eliminar/${rut}`);

