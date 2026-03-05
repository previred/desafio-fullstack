import UserForm from "./UserForm"
import type { User } from "../types/User"

interface Props {
  user: User | null
  onClose: () => void
  onUpdate: (user: User) => void
}

export default function EditUserModal({ user, onClose, onUpdate }: Props) {

  if (!user) return null

  return (
    <div style={modalStyle}>

      <div style={contentStyle}>

        <h2 style={{ color: "#212844" }}>Editar Usuario</h2>

        <UserForm
          initialData={user}
          onSubmit={(data) => {
            onUpdate({ ...user, ...data })
            onClose()
          }}
        />

        <button style={{ backgroundColor: "#212844", color: "#F0E8D5" }} onClick={onClose}>Cerrar</button>

      </div>

    </div>
  )
}

const modalStyle = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999   
}

const contentStyle = {
  background: "#F0E8D5",
  borderRadius: "20px",
  padding: 20
}