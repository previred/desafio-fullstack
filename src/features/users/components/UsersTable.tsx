import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import { useTheme } from "../../../theme/themeContext";
import { useDeleteUser, useUpdateUser, useUsers } from "../hooks/useUsers";
import LoadingUsers from "./LoadingUsers";
import UsersTableContent from "./UsersTableContent";
import type { UserRow } from "../types/users.interface";

const FormModalLazy = lazy(() => import('../../../shared/ui/FormModal'));
const LoadUsersErrorLazy = lazy(() => import('./LoadUsersError'));
const UserNotFoundLazy = lazy(() => import('./UserNotFound'));
const UsersTableEmptyLazy = lazy(() => import('./UsersTableEmpty'));
const LoadingLazy = lazy(() => import('../../../shared/ui/Loading'));

interface Props {
    search: string
}


export default function UsersTable({ search }: Props) {
    const { colors } = useTheme();
    const { data: users = [], isLoading, error } = useUsers();

    const deleteMutation = useDeleteUser();
    const updateMutation = useUpdateUser();

    const [open, setOpen] = useState(false);
    const [userEditing, setUserEditing] = useState<UserRow>();

    const searchClean = search.trim().toLowerCase();

    const filteredUsers = useMemo(() => {
        if (!searchClean) return users;

        return users.filter((u) => {
            const name = (u.name ?? "").toLowerCase();
            const email = (u.email ?? "").toLowerCase();
            return name.includes(searchClean) || email.includes(searchClean);
        });
    }, [users, searchClean]);

    const userById = useMemo(() => {
        const map = new Map<string, UserRow>();
        for (const u of users) map.set(u.id, u);

        return map;
    }, [users]);

    const handleEdit = useCallback((id: string) => {
        const u = userById.get(id);
        if (!u) return;
        setUserEditing(u);
        setOpen(true);
    }, [userById]);

    const handleDelete = useCallback(
        (id: string) => {
            deleteMutation.mutate(id);
        },
        [deleteMutation]
    );

    if (error) return <LoadUsersErrorLazy />;
    if (isLoading) return <LoadingUsers />;

    if (users.length === 0) return <UsersTableEmptyLazy />;

    if (filteredUsers.length === 0) {
        return (
            <UserNotFoundLazy searchParam={search} />
        );
    }

    return (
        <div
            style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
            }}
            className="w-full rounded-2xl border max-h-[70vh] overflow-y-auto"
        >
            <div
                style={{ backgroundColor: colors.border }}
                className="hidden sm:grid sm:grid-cols-[1.8fr_2fr_1.5fr_0.8fr] sm:gap-4 sm:px-6 sm:py-3 sm:text-lg sm:font-medium"
            >
                <div>Nombre</div>
                <div>Email</div>
                <div>Fecha de Creación</div>
                <div className="text-right">Acciones</div>
            </div>

            <div className="h-px w-full" />

            <UsersTableContent users={filteredUsers} onEdit={handleEdit} onDelete={handleDelete} />

            {open && (
                <Suspense fallback={<LoadingUsers />}>
                    <FormModalLazy
                        key={`${open}-${userEditing?.id ?? "new"}`}
                        open={open}
                        user={userEditing}
                        isSubmitting={updateMutation.isPending}
                        onClose={() => setOpen(false)}
                        onSubmit={async (values, ctx) => {
                            await updateMutation.mutateAsync({
                                id: ctx.userId!,
                                payload: values,
                            });
                            setOpen(false);
                        }}
                    />
                </Suspense>
            )}

            {deleteMutation.isPending && <LoadingLazy />}
        </div>
    );
}
