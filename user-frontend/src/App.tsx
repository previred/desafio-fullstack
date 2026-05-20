import { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { userService } from './services/userService';
import type { UserResponse, UserRequest } from './types/user';
import UserTable from './components/UserTable';
import UserForm from './components/UserForm';

export default function App() {
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<UserResponse | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await userService.getAll();
      setUsers(res.data ?? []);
    } catch {
      toast.error('Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleCreate = async (data: UserRequest) => {
    setFormLoading(true);
    try {
      await userService.create(data);
      toast.success('Usuario creado exitosamente');
      setShowForm(false);
      fetchUsers();
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error al crear usuario';
      toast.error(msg);
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (data: UserRequest) => {
    if (!editing) return;
    setFormLoading(true);
    const payload = data.contrasena ? data : { ...data, contrasena: undefined };
    try {
      await userService.update(editing.id, payload as UserRequest);
      toast.success('Usuario actualizado exitosamente');
      setEditing(null);
      fetchUsers();
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error al actualizar usuario';
      toast.error(msg);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await userService.remove(id);
      toast.success('Usuario eliminado');
      setConfirmDelete(null);
      fetchUsers();
    } catch {
      toast.error('Error al eliminar usuario');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Toaster position="bottom-right" toastOptions={{ duration: 3500 }} />

      {confirmDelete !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-7 max-w-sm w-full text-center shadow-xl">
            <p className="text-gray-700 text-base mb-5">¿Eliminar este usuario?</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="px-5 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {(showForm || editing) && (
        <UserForm
          initial={editing}
          onSubmit={editing ? handleUpdate : handleCreate}
          onCancel={() => { setShowForm(false); setEditing(null); }}
          loading={formLoading}
        />
      )}

      <header className="bg-white border-b border-gray-200 px-10 py-7 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 m-0">Mantenedor de Usuarios</h1>
          <p className="text-sm text-gray-500 mt-1">
            {users.length} usuario{users.length !== 1 ? 's' : ''} registrado{users.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-5 py-2.5 bg-violet-700 text-white rounded-lg font-semibold text-sm hover:bg-violet-800"
        >
          + Nuevo Usuario
        </button>
      </header>

      <main className="px-10 py-8">
        {loading ? (
          <p className="text-center text-gray-400 py-16">Cargando...</p>
        ) : (
          <UserTable
            users={users}
            onEdit={u => setEditing(u)}
            onDelete={id => setConfirmDelete(id)}
          />
        )}
      </main>
    </div>
  );
}