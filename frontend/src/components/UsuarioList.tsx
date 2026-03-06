import type { UsuarioResponse } from "../types/Usuario";

interface UsuarioListProps {
  usuarios: UsuarioResponse[];
  loading: boolean;
  onEdit: (usuario: UsuarioResponse) => void;
  onDelete: (id: number) => void;
  deletingId: number | null;
}

const formatRut = (rut: number, dv: string): string => {
  return `${rut.toLocaleString("es-CL")}-${dv}`;
};

const formatDate = (dateStr: string): string => {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
};

const UsuarioList = ({ usuarios, loading, onEdit, onDelete, deletingId }: UsuarioListProps) => {
  if (loading) return <p className="loading-text">Cargando usuarios...</p>;

  return (
    <div>
      <h2>Listado de Usuarios</h2>
      {usuarios.length === 0 ? (
        <div className="table-container">
          <p className="empty-state">No hay usuarios registrados.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th>RUT</th>
                <th>Fecha Nac.</th>
                <th>Correo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nombres}</td>
                  <td>{u.apellidos}</td>
                  <td>{formatRut(u.rut, u.dv)}</td>
                  <td>{formatDate(u.fechaNacimiento)}</td>
                  <td>{u.correoElectronico}</td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-warning btn-sm" onClick={() => onEdit(u)} disabled={deletingId === u.id}>
                        Editar
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => onDelete(u.id)} disabled={deletingId !== null}>
                        {deletingId === u.id ? "Eliminando..." : "Eliminar"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UsuarioList;
