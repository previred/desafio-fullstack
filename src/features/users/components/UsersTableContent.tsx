import type { UserRow } from "../types/users.interface";
import UserTableRow from "./UserTableRow";

type UsersTableContentProps = {
    users: UserRow[];
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
};

function UsersTableContent({ users, onEdit, onDelete }: UsersTableContentProps) {
    return (
        <div className="divide-y divide-gray-400/10">
            {users.map((u) => (
                <UserTableRow
                    key={u.id}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    user={u}
                />
            ))}
        </div>
    );
}

export default UsersTableContent