import type { User, UserFormData } from "../../types/user";
import Modal from "../ui/Modal";
import UserForm from "./UserForm";

interface UserModalProps {
  open: boolean;
  user?: User | null;
  onClose: () => void;
  onSubmit: (data: UserFormData) => Promise<void>;
}

function UserModal({ open, user, onClose, onSubmit }: UserModalProps) {
  const title = user ? "Editar Usuario" : "Crear Nuevo Usuario";

  return (
    <Modal open={open} title={title} onClose={onClose}>
      <UserForm user={user} onCancel={onClose} onSubmit={onSubmit} />
    </Modal>
  );
}

export default UserModal;
