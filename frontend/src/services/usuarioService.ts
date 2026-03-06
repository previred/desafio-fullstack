import axios from "axios";
import type { UsuarioRequest, UsuarioResponse } from "../types/Usuario";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/v1/usuarios`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const usuarioService = {
  getAll: async (): Promise<UsuarioResponse[]> => {
    const response = await api.get<UsuarioResponse[]>("");
    return response.data;
  },

  getById: async (id: number): Promise<UsuarioResponse> => {
    const response = await api.get<UsuarioResponse>(`/${id}`);
    return response.data;
  },

  create: async (usuario: UsuarioRequest): Promise<UsuarioResponse> => {
    const response = await api.post<UsuarioResponse>("", usuario);
    return response.data;
  },

  update: async (id: number, usuario: UsuarioRequest): Promise<UsuarioResponse> => {
    const response = await api.put<UsuarioResponse>(`/${id}`, usuario);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/${id}`);
  },
};
