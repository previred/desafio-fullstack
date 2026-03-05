import { useEffect, useState } from "react"
import { getUsers, createUser, deleteUser, updateUser } from "../services/userService"
import type { User } from "../types/User"

import UserTable from "../components/UserTable"
import CreateUserModal from "../components/CreateUserModal"
import EditUserModal from "../components/EditUserModal"

export default function UsersPage() {

    const [users, setUsers] = useState<User[]>([])
    const [createOpen, setCreateOpen] = useState(false)
    const [editingUser, setEditingUser] = useState<User | null>(null)

    const loadUsers = async () => {
        const data = await getUsers()
        setUsers(data)
    }

    useEffect(() => {
        loadUsers()
    }, [])

    const handleCreate = async (user: User) => {
        await createUser(user)
        loadUsers()
    }

    const handleUpdate = async (user: User) => {
        if (!user.id) return
        await updateUser(user.id, user)
        loadUsers()
    }

    const handleDelete = async (id?: number) => {
        if (!id) return
        await deleteUser(id)
        loadUsers()
    }

    return (
        <div style={styles.page}>

            <div style={styles.container}>

                <div style={styles.header}>
                    <h1 style={styles.title}>Gestión de Usuarios</h1>

                    <button
                        style={styles.createButton}
                        onClick={() => setCreateOpen(true)}
                    >
                        + Crear Usuario
                    </button>
                </div>

                <div style={styles.tableContainer}>
                    <UserTable
                        users={users}
                        onEdit={setEditingUser}
                        onDelete={handleDelete}
                    />
                </div>

            </div>

            <CreateUserModal
                isOpen={createOpen}
                onClose={() => setCreateOpen(false)}
                onCreate={handleCreate}
            />

            <EditUserModal
                user={editingUser}
                onClose={() => setEditingUser(null)}
                onUpdate={handleUpdate}
            />

        </div>
    )
}

const styles = {

    page: {
        minHeight: "100vh",
        width: "100%",
        background: "#212844",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    } as const,

    container: {
        width: "95%",        
        maxWidth: "1400px",   
        background: "#F0E8D5",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.25)"
    } as const,

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px"
    } as const,

    title: {
        margin: 0,
        color: "#212844",
        fontSize: "22px",      
        fontWeight: 600
    } as const,

    createButton: {
        padding: "10px 16px",
        border: "none",
        borderRadius: "6px",
        background: "#212844",
        color: "#F0E8D5",
        fontWeight: 600,
        cursor: "pointer"
    } as const,
    tableContainer: {
        height: "500px",
        overflowY: "auto"
    } as const
}