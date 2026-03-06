import { useState, useEffect, useCallback, useRef } from "react";
import type { UsuarioResponse, UsuarioRequest } from "../types/Usuario";
import { usuarioService } from "../services/usuarioService";

export interface Toast {
  id: number;
  message: string;
  type: "success" | "error";
}

export const useUsuarios = () => {
  const [usuarios, setUsuarios] = useState<UsuarioResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastCounter = useRef(0);

  const addToast = useCallback((message: string, type: "success" | "error") => {
    const id = Date.now() + toastCounter.current++;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const fetchUsuarios = useCallback(async () => {
    setLoading(true);
    try {
      const data = await usuarioService.getAll();
      setUsuarios(data);
    } catch {
      addToast("Error al cargar usuarios", "error");
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  const crearUsuario = async (usuario: UsuarioRequest) => {
    await usuarioService.create(usuario);
    addToast("Usuario creado exitosamente", "success");
    await fetchUsuarios();
  };

  const actualizarUsuario = async (id: number, usuario: UsuarioRequest) => {
    await usuarioService.update(id, usuario);
    addToast("Usuario actualizado exitosamente", "success");
    await fetchUsuarios();
  };

  const eliminarUsuario = async (id: number) => {
    setDeletingId(id);
    try {
      await usuarioService.delete(id);
      addToast("Usuario eliminado exitosamente", "success");
      await fetchUsuarios();
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, [fetchUsuarios]);

  return {
    usuarios,
    loading,
    deletingId,
    toasts,
    addToast,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario,
  };
};
