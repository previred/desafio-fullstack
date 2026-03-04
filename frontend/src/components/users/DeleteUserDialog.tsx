import type { User } from "../../types/user";
import Modal from "../ui/Modal";

interface DeleteUserDialogProps {
  open: boolean;
  user: User;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

function DeleteUserDialog({
  open,
  user,
  loading = false,
  onClose,
  onConfirm,
}: DeleteUserDialogProps) {
  const fullName = `${user.nombres} ${user.apellidos}`;
  return (
    <Modal open={open} title="Eliminar usuario" onClose={onClose}>
      <div style={{ padding: "16px" }}>
        <p style={{ marginBottom: "16px" }}>
          ¿Estás seguro de que quieres eliminar a {fullName} ?
        </p>
        <p style={{ opacity: 0.8, marginBottom: "16px" }}>
          Esta acción no se puede deshacer.
        </p>
        <div className="form-actions">
          <button
            className="btn btn-secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default DeleteUserDialog;
