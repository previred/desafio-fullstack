import { FormEvent, useEffect, useMemo, useState } from "react";
import { createUser, deleteUser, listUsers, updateUser } from "./services/userApi";
import type { User, UserFormData } from "./types";

const emptyForm: UserFormData = {
  nombres: "",
  apellidos: "",
  rut: 0,
  dv: "",
  fechaNacimiento: "",
  correoElectronico: "",
  contrasena: ""
};

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState<UserFormData>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  const title = useMemo(
    () => (editingId ? "Editar usuario" : "Crear usuario"),
    [editingId]
  );

  useEffect(() => {
    void refreshUsers();
  }, []);

  async function refreshUsers() {
    setLoading(true);
    setError("");
    try {
      const data = (await listUsers()) as User[];
      setUsers(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      if (editingId) {
        await updateUser(editingId, form);
        setMessage("Usuario actualizado correctamente");
      } else {
        await createUser(form);
        setMessage("Usuario creado correctamente");
      }
      resetForm();
      await refreshUsers();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  function startEdit(user: User) {
    setEditingId(user.id);
    setForm({
      nombres: user.nombres,
      apellidos: user.apellidos,
      rut: user.rut,
      dv: user.dv,
      fechaNacimiento: user.fechaNacimiento,
      correoElectronico: user.correoElectronico,
      contrasena: user.contrasena
    });
    setMessage("");
    setError("");
  }

  async function handleDelete(id: number) {
    setError("");
    setMessage("");
    try {
      await deleteUser(id);
      setMessage("Usuario eliminado correctamente");
      if (editingId === id) {
        resetForm();
      }
      await refreshUsers();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <main className="layout">
      <header className="hero">
        <h1>Mantenedor de Usuarios</h1>
        <p>CRUD Fullstack con Spring Boot + React</p>
      </header>

      <section className="card">
        <h2>{title}</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <input
            required
            placeholder="Nombres"
            value={form.nombres}
            onChange={(e) => setForm({ ...form, nombres: e.target.value })}
          />
          <input
            required
            placeholder="Apellidos"
            value={form.apellidos}
            onChange={(e) => setForm({ ...form, apellidos: e.target.value })}
          />
          <input
            required
            type="number"
            min={1}
            placeholder="RUT"
            value={form.rut || ""}
            onChange={(e) => setForm({ ...form, rut: Number(e.target.value) })}
          />
          <input
            required
            maxLength={1}
            placeholder="DV"
            value={form.dv}
            onChange={(e) => setForm({ ...form, dv: e.target.value.toUpperCase() })}
          />
          <input
            required
            type="date"
            value={form.fechaNacimiento}
            onChange={(e) => setForm({ ...form, fechaNacimiento: e.target.value })}
          />
          <input
            required
            type="email"
            placeholder="Correo electrónico"
            value={form.correoElectronico}
            onChange={(e) => setForm({ ...form, correoElectronico: e.target.value })}
          />
          <input
            required
            minLength={6}
            placeholder="Contraseña"
            type="password"
            value={form.contrasena}
            onChange={(e) => setForm({ ...form, contrasena: e.target.value })}
          />

          <div className="actions">
            <button type="submit">{editingId ? "Actualizar" : "Crear"}</button>
            {editingId && (
              <button type="button" className="ghost" onClick={resetForm}>
                Cancelar
              </button>
            )}
          </div>
        </form>
        {message && <p className="ok">{message}</p>}
        {error && <p className="error">{error}</p>}
      </section>

      <section className="card">
        <h2>Listado de usuarios</h2>
        {loading ? (
          <p>Cargando...</p>
        ) : users.length === 0 ? (
          <p>No hay usuarios registrados.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>RUT</th>
                  <th>Correo</th>
                  <th>Fecha nacimiento</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{`${user.nombres} ${user.apellidos}`}</td>
                    <td>{`${user.rut}-${user.dv}`}</td>
                    <td>{user.correoElectronico}</td>
                    <td>{user.fechaNacimiento}</td>
                    <td className="actions">
                      <button type="button" onClick={() => startEdit(user)}>
                        Editar
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => void handleDelete(user.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
