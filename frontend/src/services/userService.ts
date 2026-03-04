import axios from "axios";
import type { User, UserFormData } from "../types/user";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api",
});

const userService = {
  async getAll(): Promise<User[]> {
    const { data } = await api.get<User[]>("/users");
    return data;
  },

  async create(data: UserFormData): Promise<User> {
    const { data: created } = await api.post<User>("/users", data);
    return created;
  },

  async update(id: number, data: Partial<UserFormData>): Promise<User> {
    const { data: updated } = await api.put<User>(`/users/${id}`, data, {
      headers: {
        Authorization: `Bearer ${id}`,
      },
    });
    return updated;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/users/${id}`, {
      headers: {
        Authorization: `Bearer ${id}`,
      },
    });
  },
};

export default userService;
