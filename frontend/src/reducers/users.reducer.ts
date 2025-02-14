import { UsersActionsType } from "@/actions/types/users-action.type";
import { User } from "@/common/interfaces/user";

interface UserAction {
    type: typeof UsersActionsType[keyof typeof UsersActionsType]; // Corrección aquí
    payload: User | User[] | number;
}

const userReducer = (state: User[], action: UserAction): User[] => {
    switch (action.type) {
        case UsersActionsType.FETCH_USERS:
            return Array.isArray(action.payload) ? action.payload : state;
        case UsersActionsType.ADD_USER:
            return [...state, action.payload as User];
        case UsersActionsType.UPDATE_USER:
            return state.map((user) =>
                user.id === (action.payload as User).id ? { ...user, ...(action.payload as User) } : user
            );
        case UsersActionsType.REMOVE_USER:
            return state.filter((user) => user.id !== (action.payload as number));
        default:
            return state;
    }
};

export default userReducer;
