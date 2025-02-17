import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserByRut, updateUser } from "../api/api";
import UserForm from "../components/UserForm";

export default function UserEdit() {
  const { rut } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUserByRut(String(rut)).then(response => setUser(response.data));
  }, [rut]);

  const handleUpdate = async (data: any) => {
    await updateUser( data);
    navigate("/");
  };

  return user ? <UserForm onSubmit={handleUpdate} /> : <p>Cargando...</p>;
}
