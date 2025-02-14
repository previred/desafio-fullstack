
import { User } from "@/common/interfaces/user";
import { UsersActions, UsersActionsType } from "./types/users-action.type";

export const setUsers = (users: User[]): UsersActions => ({
    type: UsersActionsType.FETCH_USERS,
    payload: users,
});

export const addUser = (user: User): UsersActions => ({
    type: UsersActionsType.ADD_USER,
    payload: user,
});

export const updateUser = (user: User): UsersActions => ({
    type: UsersActionsType.UPDATE_USER,
    payload: user,
});

export const removeUser = (userId: number): UsersActions => ({
    type: UsersActionsType.REMOVE_USER,
    payload: userId,
});
