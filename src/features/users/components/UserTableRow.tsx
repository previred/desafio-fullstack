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

            className="grid grid-cols-[1.8fr_2fr_1.5fr_0.8fr] gap-4 px-3 py-3 text-[17px]"
        >
            <div className="font-semibold">{user.name}</div>
            <div>{user.email}</div>
            <div>{user.createdAt}</div>

            <div className="flex items-center justify-end gap-5 ">
                <button
                    onClick={() => onEdit(user.id)}
                    className="cursor-pointer rounded-lg p-2 transition hover:bg-white/5 hover:text-green-500"
                >
                    <Pencil size={18} />
                </button>

                <button
                    onClick={() => onDelete(user.id)}
                    className="cursor-pointer rounded-lg p-2 transition hover:bg-white/5 hover:text-red-400"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    )
}

export default memo(UserTableRow)