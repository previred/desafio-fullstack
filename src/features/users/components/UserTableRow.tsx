import { Pencil, Trash2 } from 'lucide-react'
import type { UserRow } from '../types/users.interface'
import { memo } from 'react';

interface Props {
    user: UserRow;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
}
const UserTableRow = ({ user, onDelete, onEdit }: Props) => {
    return (
        <div
            className="grid grid-cols-[1fr_auto] gap-3 px-4 py-4 text-[15px] sm:grid-cols-[1.8fr_2fr_1.5fr_0.8fr] sm:gap-4 sm:px-6 sm:py-3 sm:text-[17px]"
        >
            <div className="grid gap-2 min-w-0 sm:contents">
                <div className="grid gap-1">
                    <span className="text-xs uppercase tracking-wide opacity-70 sm:hidden">Nombre</span>
                    <span className="font-semibold wrap-break-word">{user.name}</span>
                </div>

                <div className="grid gap-1">
                    <span className="text-xs uppercase tracking-wide opacity-70 sm:hidden">Email</span>
                    <span className="break-all">{user.email}</span>
                </div>

                <div className="grid gap-1">
                    <span className="text-xs uppercase tracking-wide opacity-70 sm:hidden">Fecha de Creacion</span>
                    <span>{user.createdAt}</span>
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 sm:items-center sm:gap-5">
                <button
                    onClick={() => onEdit(user.id)}
                    className="cursor-pointer rounded-lg p-2 transition hover:bg-white/5 hover:text-green-500"
                    aria-label={`Editar ${user.name}`}
                >
                    <Pencil size={18} />
                </button>

                <button
                    onClick={() => onDelete(user.id)}
                    className="cursor-pointer rounded-lg p-2 transition hover:bg-white/5 hover:text-red-400"
                    aria-label={`Eliminar ${user.name}`}
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    )
}

export default memo(UserTableRow)
