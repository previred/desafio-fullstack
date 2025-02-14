import { User } from "@/common/interfaces/user";


export const UsersActionsType = {
    FETCH_USERS: 'FETCH_USERS',
    ADD_USER: 'ADD_USER',
    UPDATE_USER: 'UPDATE_USER',
    REMOVE_USER: 'REMOVE_USER',
};

export type UsersActions =
    | { type: typeof UsersActionsType.FETCH_USERS; payload: User[] }
    | { type: typeof UsersActionsType.ADD_USER; payload: User }
    | { type: typeof UsersActionsType.UPDATE_USER; payload: User }
    | { type: typeof UsersActionsType.REMOVE_USER; payload: number };
