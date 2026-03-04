import { useState } from "react";
import type { User } from "./types/user";
import "./Styles/App.css";
import UserTable from "./components/users/UserTable";
import useUsers from "./hooks/useUser";
import UserModal from "./components/users/UserModal";
import DeleteUserDialog from "./components/users/DeleteUserDialog";

type ModalType = "create" | "edit" | "delete" | null;

function App() {
  const { users, createUser, updateUser, deleteUser, loading } = useUsers();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<ModalType>(null);
  const filteredUsers = users.filter((u) => {
    const term = search.toLowerCase().trim();
    if (!term) return true;

    const fullName = `${u.nombres} ${u.apellidos}`.toLowerCase();

    return (
      fullName.includes(term) ||
      u.nombres.toLowerCase().includes(term) ||
      u.apellidos.toLowerCase().includes(term) ||
      u.correoElectronico.toLowerCase().includes(term) ||
      String(u.rut).includes(term)
    );
  });

  return (
    <>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <div className="header-brand">
              <div className="brand-mark">U</div>
              <div>
                <h1>Mantenedor de Usuarios</h1>
                <p className="header-sub">Gestión de usuarios del sistema</p>
              </div>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => setModal("create")}
            >
              + Nuevo usuario
            </button>
          </div>
        </header>
        <main className="app-main">
          <div className="toolbar">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Buscar por nombre, correo o RUT..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          {loading ? (
            <div className="loading-container">
              <div className="spinner" />
              <p>Cargando usuarios...</p>
            </div>
          ) : (
            <UserTable
              users={filteredUsers}
              onEdit={(user) => {
                setSelectedUser(user);
                setModal("edit");
              }}
              onDelete={(user) => {
                setSelectedUser(user);
                setModal("delete");
              }}
            />
          )}

          {(modal === "create" || modal === "edit") && (
            <UserModal
              open
              user={modal === "edit" ? selectedUser : null}
              onClose={() => setModal(null)}
              onSubmit={async (data) => {
                if (modal === "create") {
                  await createUser(data);
                } else {
                  if (!selectedUser) return;
                  await updateUser(selectedUser.id, data);
                }

                setModal(null);
                setSelectedUser(null);
              }}
            />
          )}
          {modal === "delete" && selectedUser && (
            <DeleteUserDialog
              open
              user={selectedUser}
              onClose={() => {
                setModal(null);
                setSelectedUser(null);
              }}
              onConfirm={async () => {
                await deleteUser(selectedUser.id);
                setModal(null);
                setSelectedUser(null);
              }}
            />
          )}
        </main>
      </div>
    </>
  );
}

export default App;
