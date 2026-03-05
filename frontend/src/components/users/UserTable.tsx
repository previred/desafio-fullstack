import type { User } from '../../types';
import { UserRow } from './UserRow';
import { Inbox } from 'lucide-react';

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export const UserTable = ({ users, onEdit, onDelete }: UserTableProps) => {
  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--bg-main)] to-[var(--border)] flex items-center justify-center mb-4 shadow-inner">
          <Inbox className="w-10 h-10 text-[var(--text-muted)]" />
        </div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
          Sin usuarios
        </h3>
        <p className="text-sm text-[var(--text-secondary)] text-center max-w-sm">
          No hay usuarios registrados en el sistema. Comienza agregando un nuevo usuario.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <div className="hidden md:block">
        <table className="w-full table-fixed">
          <thead>
            <tr className="bg-[var(--bg-main)] border-b border-[var(--border)]">
              <th className="px-6 py-4 text-left w-[28%]">
                <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Usuario</span>
              </th>
              <th className="px-6 py-4 text-left w-[18%]">
                <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">RUT</span>
              </th>
              <th className="px-6 py-4 text-left hidden lg:table-cell w-[18%]">
                <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Nacimiento</span>
              </th>
              <th className="px-6 py-4 text-left w-[26%]">
                <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Correo</span>
              </th>
              <th className="px-6 py-4 text-right w-[10%]">
                <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <UserRow
                key={user.id}
                user={user}
                onEdit={onEdit}
                onDelete={onDelete}
                index={index}
              />
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="md:hidden space-y-3 p-4">
        {users.map((user, index) => (
          <UserRow
            key={user.id}
            user={user}
            onEdit={onEdit}
            onDelete={onDelete}
            index={index}
            isMobile
          />
        ))}
      </div>
    </div>
  );
};
