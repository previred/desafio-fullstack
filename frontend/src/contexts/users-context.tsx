"use client";

import { createContext, useReducer, useEffect, useCallback, ReactNode, useState } from "react";
import { fetchUsers as fetchUsersService, createUser as createUserService, deleteUser as deleteUserService, updateUser as updateUserService } from "@/services/users.service";
import { User } from "@/common/interfaces/user";
import { UsersActionsType } from "@/actions/types/users-action.type";
import Swal from "sweetalert2";
import userReducer from "../reducers/users.reducer";
import { handleApiError } from "@/common/utils/handle-api-error.util";

export type UserContextType = {
  users: User[];
  getUsers: () => void;
  fetchUsersLoading: boolean;
  createUser: (user: User) => Promise<boolean>;
  deleteUser: (userId: number) => Promise<void>;
  updateUser: (user: User) => Promise<boolean>;
};

export const UserContext = createContext<UserContextType | null>(null);

export type UserContextProviderProps = {
  children: ReactNode;
};

export function UserContextProvider({ children }: UserContextProviderProps) {
  const [users, dispatch] = useReducer(userReducer, []);
  const [fetchUsersLoading, setFetchUsersLoading] = useState<boolean>(false);

  const getUsers = useCallback(async (): Promise<void> => {
    setFetchUsersLoading(true);
    try {
      const fetchedUsers: User[] = await fetchUsersService();
      dispatch({ type: UsersActionsType.FETCH_USERS, payload: fetchedUsers });
    } catch (error) {
      handleApiError(error);
    } finally {
      setFetchUsersLoading(false);
    }
  }, []);

  const createUser = useCallback(async (user: User): Promise<boolean> => {
    try {
      const newUser = await createUserService(user);
      dispatch({ type: UsersActionsType.ADD_USER, payload: newUser });
      Swal.fire("Usuario creado", "El usuario ha sido creado con éxito", "success");
      return true;
    } catch (error) {
      handleApiError(error);
      return false;
    }
  }, []);

  const deleteUser = useCallback(async (userId: number): Promise<void> => {
    try {
      const success = await deleteUserService(userId);
      if (success) {
        dispatch({ type: UsersActionsType.REMOVE_USER, payload: userId });
        Swal.fire("Usuario eliminado", "El usuario ha sido eliminado con éxito", "success");
      }
    } catch (error) {
      handleApiError(error);
    }
  }, []);

  const updateUser = useCallback(async (user: User): Promise<boolean> => {
    try {
      const updatedUser = await updateUserService(user); 
      dispatch({ type: UsersActionsType.UPDATE_USER, payload: updatedUser });
      Swal.fire("Usuario actualizado", "El usuario ha sido actualizado con éxito", "success");
      return true;
    } catch (error) {
      handleApiError(error);
      return false;
    }
  }, []);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const contextValue: UserContextType = {
    users,
    getUsers,
    fetchUsersLoading,
    createUser,
    deleteUser,
    updateUser
  };

  return <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>;
}
