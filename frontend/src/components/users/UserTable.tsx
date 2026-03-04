import type { User } from "../../types/user";
import { formatRut, formatDate } from "../../utils/format";
import "../../styles/table.css"

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  return (
    <>
      {users.length === 0 ? (
        <div className="empty-state">
          <p>No se encontraron usuarios.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr>
                <th>Nombre completo</th>
                <th>RUT</th>
                <th>Correo electrónico</th>
                <th>Fecha de nacimiento</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-name-cell">
                      <div className="user-avatar">
                        {user.nombres.charAt(0)}
                        {user.apellidos.charAt(0)}
                      </div>
                      <div>
                        <span className="user-full-name">
                          {user.nombres} {user.apellidos}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="rut-cell">{formatRut(user.rut, user.dv)}</td>
                  <td>{user.correoElectronico}</td>
                  <td>{formatDate(user.fechaNacimiento)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-edit"
                        onClick={() => onEdit(user)}
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button
                        className="btn btn-delete"
                        onClick={() => onDelete(user)}
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default UserTable;
