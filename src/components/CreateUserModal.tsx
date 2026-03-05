import UserForm from "./UserForm"
import type { User } from "../types/User"

interface Props {
  isOpen: boolean
  onClose: () => void
  onCreate: (user: User) => void
}

export default function CreateUserModal({ isOpen, onClose, onCreate }: Props) {

  if (!isOpen) return null

  return (
    <div style={modalStyle}>

      <div style={contentStyle}>

        <h2 style={{ color: "#212844" }}>Crear Usuario</h2>

        <UserForm
          onSubmit={(data) => {
            onCreate(data)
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
  borderRadius: "20px",
  background: "#F0E8D5",
  padding: 20
}