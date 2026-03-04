import { useState, useCallback, useEffect } from "react";
import type { User, UserFormData } from "../types/user";
import userService from "../services/userService.config";
import toast from "react-hot-toast";

interface UseUsersReturn {
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  createUser: (data: UserFormData) => Promise<void>;
  updateUser: (id: number, data: Partial<UserFormData>) => Promise<void>;
  deleteUser: (id: number) => Promise<void>;
}

function useUsers(): UseUsersReturn {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch {
      setError("Error al cargar los usuarios");
    } finally {
      setLoading(false);
    }
  }, []);

  const createUser = useCallback(async (data: UserFormData) => {
    setLoading(true);
    setError(null);
    try {
      const newUser = await userService.create(data);
      setUsers((prev) => [...prev, newUser]);
      toast.success("Usuario creado exitosamente");
    } catch {
      setError("Error al crear el usuario");
      toast.error("Error al crear el usuario");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateUser = useCallback(
    async (id: number, data: Partial<UserFormData>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await userService.update(id, data);
        setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
        toast.success("Usuario actualizado exitosamente");
      } catch {
        setError("Error al actualizar el usuario");
        toast.error("Error al actualizar el usuario");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteUser = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await userService.delete(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success("Usuario eliminado exitosamente");
    } catch {
      setError("Error al eliminar el usuario");
      toast.error("Error al eliminar el usuario");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}

export default useUsers;
