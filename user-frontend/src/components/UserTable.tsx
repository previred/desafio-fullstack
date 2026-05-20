import type { UserResponse } from '../types/user';

interface Props {
  users: UserResponse[];
  onEdit: (user: UserResponse) => void;
  onDelete: (id: number) => void;
}

export default function UserTable({ users, onEdit, onDelete }: Props) {

    
  if (users.length === 0) {
    return <p className="text-center text-gray-400 py-10">No hay usuarios registrados.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {['ID', 'Nombres', 'Apellidos', 'RUT', 'Fecha Nac.', 'Correo', 'Acciones'].map(h => (
              <th key={h} className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700 border-b border-gray-200 whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-4 py-3 text-gray-700">{u.id}</td>
              <td className="px-4 py-3 text-gray-700">{u.nombres}</td>
              <td className="px-4 py-3 text-gray-700">{u.apellidos}</td>
              <td className="px-4 py-3 text-gray-700">{u.rut}-{u.dv}</td>
              <td className="px-4 py-3 text-gray-700">{u.fechaNacimiento}</td>
              <td className="px-4 py-3 text-gray-700">{u.correoElectronico}</td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(u)}
                    className="px-3 py-1 bg-violet-100 text-violet-700 rounded-md font-medium text-xs hover:bg-violet-200"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(u.id)}
                    className="px-3 py-1 bg-red-100 text-red-600 rounded-md font-medium text-xs hover:bg-red-200"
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