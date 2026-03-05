import type { User } from "../types/User";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id?: number) => void;
}

export default function UserTable({ users, onEdit, onDelete }: Props) {
  return (
    <div style={styles.wrapper}>

      <table style={styles.table}>

        <thead style={styles.thead}>
          <tr>
            <th style={{ ...styles.th, width: "15%" }}>Nombres</th>
            <th style={{ ...styles.th, width: "15%" }}>Apellidos</th>
            <th style={{ ...styles.th, width: "15%" }}>RUT</th>
            <th style={{ ...styles.th, width: "15%" }}>Fecha Nacimiento</th>
            <th style={{ ...styles.th, width: "25%" }}>Correo</th>
            <th style={{ ...styles.th, width: "15%" }}>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan={6} style={styles.empty}>
                No hay usuarios registrados
              </td>
            </tr>
          )}

          {users.map((user) => (
            <tr key={user.id} style={styles.row}>

              <td style={styles.td}>{user.nombres}</td>
              <td style={styles.td}>{user.apellidos}</td>

              <td style={styles.td}>
                {user.rut}-{user.dv}
              </td>

              <td style={styles.td}>
                {new Date(user.fechaNacimiento).toLocaleDateString()}
              </td>

              <td style={styles.td}>{user.correoElectronico}</td>

              <td style={styles.td}>
                <div style={styles.actions}>
                  <button
                    style={styles.editButton}
                    onClick={() => onEdit(user)}
                  >
                    Editar
                  </button>

                  <button
                    style={styles.deleteButton}
                    onClick={() => onDelete(user.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </td>

            </tr>
          ))}

        </tbody>
      </table>

    </div>
  );
}

const styles = {

  wrapper: {
    maxHeight: "500px",
    overflowY: "auto" as const,
    borderRadius: "10px"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    tableLayout: "fixed" as const,
    background: "#F0E8D5",
    fontFamily: "Arial, sans-serif"
  },

  thead: {
    position: "sticky" as const,
    top: 0,
    background: "#212844",
    zIndex: 1
  },

  th: {
    padding: "14px",
    textAlign: "left" as const,
    color: "#F0E8D5",
    fontWeight: 600
  },

  row: {
    borderBottom: "1px solid #ddd",
    transition: "background 0.2s"
  },

  td: {
    padding: "12px",
    color: "#212844",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },

  empty: {
    padding: "30px",
    textAlign: "center" as const,
    color: "#666"
  },

  actions: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    justifyContent: "center"
  },

  editButton: {
    padding: "6px 12px",
    border: "none",
    borderRadius: "5px",
    background: "#212844",
    color: "#F0E8D5",
    cursor: "pointer"
  },

  deleteButton: {
    padding: "6px 12px",
    border: "none",
    borderRadius: "5px",
    background: "#a63d3d",
    color: "white",
    cursor: "pointer"
  }

};