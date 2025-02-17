import { createUser } from "../api/api";
import UserForm from "../components/UserForm";
import { useNavigate } from "react-router-dom";
import "../styles/UserCreate.css"; 

export default function UserCreate() {
  const navigate = useNavigate();

  const handleCreate = async (data: any) => {
    await createUser(data);
    navigate("/");
  };

  return (
    <div className="user-create-container">
      <div className="user-form-wrapper"> {/* Contenedor para centrar correctamente */}
        <UserForm defaultValues={{ nombres: "", apellidos: "", correoElectronico: "" }} onSubmit={handleCreate} />
      </div>
    </div>
  );
}
