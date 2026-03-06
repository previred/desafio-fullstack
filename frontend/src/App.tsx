import { useState } from "react";
import type { UsuarioRequest, UsuarioResponse } from "./types/Usuario";
import { useUsuarios } from "./hooks/useUsuarios";
import UsuarioForm from "./components/UsuarioForm";
import UsuarioList from "./components/UsuarioList";
import ConfirmModal from "./components/ConfirmModal";

function App() {
  const { usuarios, loading, deletingId, toasts, addToast, crearUsuario, actualizarUsuario, eliminarUsuario } = useUsuarios();
  const [editingUser, setEditingUser] = useState<UsuarioResponse | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);

  const handleCreate = async (data: UsuarioRequest) => {
    await crearUsuario(data);
    setShowForm(false);
  };

  const handleUpdate = async (data: UsuarioRequest) => {
    if (editingUser) {
      await actualizarUsuario(editingUser.id, data);
      setEditingUser(null);
      setShowForm(false);
    }
  };

  const handleEdit = (usuario: UsuarioResponse) => {
    setEditingUser(usuario);
    setShowForm(true);
  };

  const handleDeleteRequest = (id: number) => {
    setDeleteTarget(id);
  };

  const handleDeleteConfirm = async () => {
    if (deleteTarget === null) return;
    try {
      await eliminarUsuario(deleteTarget);
      setDeleteTarget(null);
    } catch {
      addToast("Error al eliminar usuario", "error");
      setDeleteTarget(null);
    }
  };

  const handleCancel = () => {
    setEditingUser(null);
    setShowForm(false);
  };

  return (
    <>
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>

      {deleteTarget !== null && (
        <ConfirmModal
          message="¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer."
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
          confirming={deletingId !== null}
        />
      )}

      <div>
        <h1>Administración de Usuarios</h1>

        {!showForm && (
          <button className="btn btn-primary btn-new" onClick={() => setShowForm(true)}>
            + Nuevo Usuario
          </button>
        )}

        {showForm && (
          <UsuarioForm
            onSubmit={editingUser ? handleUpdate : handleCreate}
            initialData={editingUser}
            onCancel={handleCancel}
          />
        )}

        <UsuarioList
          usuarios={usuarios}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
          deletingId={deletingId}
        />
      </div>
    </>
  );
}

export default App;
