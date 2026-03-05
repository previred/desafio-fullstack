import { Pencil, Trash2, Calendar, CreditCard, Mail, CheckCircle } from 'lucide-react';
import type { User } from '../../types';
import { formatRut } from '../../utils/validateRut';
import { formatDate, calculateAge } from '../../utils/formatDate';

interface UserRowProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  index?: number;
  isMobile?: boolean;
}

export const UserRow = ({ user, onEdit, onDelete, index = 0, isMobile = false }: UserRowProps) => {
  const initials = `${user.nombres.charAt(0)}${user.apellidos.charAt(0)}`.toUpperCase();
  const age = calculateAge(user.fechaNacimiento);
  
  const avatarColors = [
    'from-blue-500 to-blue-700',
    'from-emerald-500 to-emerald-700',
    'from-violet-500 to-violet-700',
    'from-amber-500 to-amber-700',
    'from-rose-500 to-rose-700',
    'from-cyan-500 to-cyan-700',
  ];
  const avatarColor = avatarColors[user.id % avatarColors.length];
  
  if (isMobile) {
    return (
      <div 
        className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-4 
          shadow-sm hover:shadow-lg hover:border-[var(--primary)]/30 
          transition-all duration-300 animate-fade-in"
        style={{ animationDelay: `${index * 50}ms` }}
      >
        <div className="flex items-start gap-3 mb-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarColor} flex items-center justify-center flex-shrink-0 shadow-lg`}>
            <span className="text-white font-bold text-lg">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-[var(--text-primary)] truncate">
                {user.nombres} {user.apellidos}
              </h3>
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[var(--success)]/10 flex items-center justify-center">
                <CheckCircle className="w-3 h-3 text-[var(--success)]" />
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <Mail className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              <p className="text-sm text-[var(--text-secondary)] truncate">{user.correoElectronico}</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--primary)]/10 text-[var(--primary)] rounded-lg text-xs font-semibold">
            <CreditCard className="w-3.5 h-3.5" />
            {formatRut(user.rut, user.dv)}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--secondary)]/10 text-[var(--secondary)] rounded-lg text-xs font-semibold">
            <Calendar className="w-3.5 h-3.5" />
            {age} años
          </span>
        </div>
        
        <div className="flex gap-2 pt-3 border-t border-[var(--border-light)]">
          <button
            onClick={() => onEdit(user)}
            aria-label={`Editar usuario ${user.nombres} ${user.apellidos}`}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold
              text-[var(--primary)] bg-[var(--primary)]/5 hover:bg-[var(--primary)]/15 
              rounded-xl transition-all duration-200 hover:shadow-md"
          >
            <Pencil size={16} />
            Editar
          </button>
          <button
            onClick={() => onDelete(user)}
            aria-label={`Eliminar usuario ${user.nombres} ${user.apellidos}`}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold
              text-[var(--danger)] bg-[var(--danger)]/5 hover:bg-[var(--danger)]/15 
              rounded-xl transition-all duration-200 hover:shadow-md"
          >
            <Trash2 size={16} />
            Eliminar
          </button>
        </div>
      </div>
    );
  }

  return (
    <tr 
      className="group hover:bg-gradient-to-r hover:from-[var(--primary)]/5 hover:to-transparent 
        transition-all duration-300 animate-fade-in border-b border-[var(--border-light)] last:border-b-0"
      style={{ animationDelay: `${index * 30}ms` }}
    >
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${avatarColor} flex items-center justify-center flex-shrink-0 
            shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300`}>
            <span className="text-white font-semibold text-sm">{initials}</span>
          </div>
          <div className="min-w-0">
            <p className="font-medium text-sm text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors truncate">
              {user.nombres} {user.apellidos}
            </p>
            <p className="text-xs text-[var(--text-muted)]">ID: {user.id}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <code className="font-mono text-sm text-[var(--text-primary)] bg-[var(--bg-main)] px-2.5 py-1 rounded-md">
          {formatRut(user.rut, user.dv)}
        </code>
      </td>
      <td className="px-6 py-4 hidden lg:table-cell">
        <div className="flex items-center gap-3">
          <span className="text-sm text-[var(--text-secondary)]">
            {formatDate(user.fechaNacimiento)}
          </span>
          <span className="text-xs font-medium text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-0.5 rounded-full">
            {age}
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="text-sm text-[var(--text-secondary)]">
          {user.correoElectronico}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={() => onEdit(user)}
            aria-label={`Editar usuario ${user.nombres} ${user.apellidos}`}
            className="p-2 text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/10 
              rounded-lg transition-all duration-200"
            title="Editar usuario"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={() => onDelete(user)}
            aria-label={`Eliminar usuario ${user.nombres} ${user.apellidos}`}
            className="p-2 text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10 
              rounded-lg transition-all duration-200"
            title="Eliminar usuario"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
};
