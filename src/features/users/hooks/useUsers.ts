import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UserRow } from "../types/users.interface";
import { usersService, type CreateUserInput, type UpdateUserInput } from "../services/users.service";

export const USERS_QUERY_KEY = ["users"] as const;

export function useUsers() {
    return useQuery<UserRow[]>({
        queryKey: USERS_QUERY_KEY,
        queryFn: usersService.getUsers,
        staleTime: 1000 * 60 * 3,
        refetchOnWindowFocus: false
    });
}

export function useCreateUser() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateUserInput) => usersService.createUser(payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: USERS_QUERY_KEY }),
    });
}

export function useUpdateUser() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (args: { id: string; payload: UpdateUserInput }) =>
            usersService.updateUser(args.id, args.payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: USERS_QUERY_KEY }),
    });
}

export function useDeleteUser() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => usersService.deleteUser(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: USERS_QUERY_KEY }),
    });
}