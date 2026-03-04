import axios from "axios";
import type { User, UserFormData } from "../types/user";
import toast from "react-hot-toast";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api",
});

const userService = {
  async getAll(): Promise<User[]> {
    try {
      const { data } = await api.get<User[]>("/users");
      return data;
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Error al cargar los usuarios");
      throw error;
    }
  },

  async create(data: UserFormData): Promise<User> {
    try {
      const { data: created } = await api.post<User>("/users", data);
      return created;
    } catch (error) {
      console.error("Error creating user:", error);
      toast.error("Error al crear el usuario");
      throw error;
    }
  },

  async update(id: number, data: Partial<UserFormData>): Promise<User> {
    try {
      const { data: updated } = await api.put<User>(`/users/${id}`, data, {
        headers: {
          Authorization: `Bearer ${id}`,
        },
      });
      return updated;
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Error al actualizar el usuario");
      throw error;
    }
  },

  async delete(id: number): Promise<void> {
    try {
      await api.delete(`/users/${id}`, {
        headers: {
          Authorization: `Bearer ${id}`,
        },
      });
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Error al eliminar el usuario");
      throw error;
    }
  },
};

export default userService;
