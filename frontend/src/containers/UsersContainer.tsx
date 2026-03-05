import { useState, useMemo } from 'react';
import { Plus, Users, AlertCircle, Download } from 'lucide-react';
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser, useDebounce } from '../hooks';
import { UserTable, UserForm, SearchBar, Modal, ConfirmDialog, Button, UserTableSkeleton, UserCardSkeleton } from '../components';
import { useToast } from '../context';
import { exportUsersToCsv } from '../utils';
import type { User } from '../types';
import type { UserFormData } from '../schemas';

export const UsersContainer = () => {
  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const { showToast } = useToast();
  const debouncedSearch = useDebounce(search, 300);

  const { data: users = [], isLoading, isError } = useUsers();
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  // TODO: agregar paginacion del lado del servidor cuando haya muchos usuarios
  const filteredUsers = useMemo(() => {
    if (!debouncedSearch) return users;
    
    const searchLower = debouncedSearch.toLowerCase();
    return users.filter(
      (user) =>
        user.nombres.toLowerCase().includes(searchLower) ||
        user.apellidos.toLowerCase().includes(searchLower) ||
        user.correoElectronico.toLowerCase().includes(searchLower)
    );
  }, [users, debouncedSearch]);

  const handleCreate = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleDelete = (user: User) => {
    setDeletingUser(user);
  };

  const handleFormSubmit = async (data: UserFormData) => {
    try {
      if (editingUser) {
        await updateUser.mutateAsync({ id: editingUser.id, data });
        showToast('Usuario actualizado correctamente', 'success');
      } else {
        await createUser.mutateAsync(data);
        showToast('Usuario creado correctamente', 'success');
      }
      setIsFormOpen(false);
      setEditingUser(null);
    } catch {
      showToast('Error al guardar el usuario', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (deletingUser) {
      try {
        await deleteUser.mutateAsync(deletingUser.id);
        showToast('Usuario eliminado correctamente', 'success');
        setDeletingUser(null);
      } catch {
        showToast('Error al eliminar el usuario', 'error');
      }
    }
  };

  const handleExportCsv = () => {
    if (users.length === 0) {
      showToast('No hay usuarios para exportar', 'info');
      return;
    }
    exportUsersToCsv(users);
    showToast(`${users.length} usuarios exportados a CSV`, 'success');
  };

  if (isError) {
    return (
      <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--danger)]/20 p-8 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-[var(--danger)]/10 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-[var(--danger)]" />
        </div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
          Error de conexion
        </h3>
        <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
          No se pudo conectar con el servidor. Verifique que la API este funcionando correctamente.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="w-full sm:w-auto sm:flex-1 sm:max-w-md">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button onClick={handleExportCsv} variant="secondary" size="lg" className="flex-1 sm:flex-none">
            <Download size={18} />
            <span className="hidden sm:inline">Exportar</span>
          </Button>
          <Button onClick={handleCreate} size="lg" className="flex-1 sm:flex-none">
            <Plus size={20} />
            <span className="hidden sm:inline">Nuevo Usuario</span>
            <span className="sm:hidden">Nuevo</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border)] p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-[var(--primary)]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">{users.length}</p>
              <p className="text-xs text-[var(--text-secondary)]">Total usuarios</p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border)] p-4 hidden sm:block">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--success)]/10 flex items-center justify-center">
              <span className="w-3 h-3 bg-[var(--success)] rounded-full"></span>
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">{filteredUsers.length}</p>
              <p className="text-xs text-[var(--text-secondary)]">Mostrando</p>
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
          <div className="hidden md:block">
            <UserTableSkeleton />
          </div>
          <div className="md:hidden">
            <UserCardSkeleton />
          </div>
        </div>
      ) : (
        <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
          <UserTable
            users={filteredUsers}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      )}

      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingUser(null);
        }}
        title={editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}
      >
        <UserForm
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingUser(null);
          }}
          initialData={editingUser || undefined}
          isLoading={createUser.isPending || updateUser.isPending}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={handleConfirmDelete}
        title="Eliminar Usuario"
        message={`Esta seguro que desea eliminar a ${deletingUser?.nombres} ${deletingUser?.apellidos}? Esta accion no se puede deshacer.`}
        isLoading={deleteUser.isPending}
      />
    </div>
  );
};
