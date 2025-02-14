import { User } from '@/common/interfaces/user';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/users';

export const fetchUsers = async (): Promise<User[]> => {
  try {
    const response = await axios.get(API_URL);
    return response?.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response;
    }
    throw new Error("Error inesperado al crear el usuario");
  }
};

export const createUser = async (newUser: User): Promise<User> => {
  try {
    const response = await axios.post<User>(API_URL, newUser);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response;
    }
    throw new Error("Error inesperado al crear el usuario");
  }
};

export const updateUser = async (updatedUser: User): Promise<User> => {
  try {
    const response = await axios.put(`${API_URL}/${updatedUser.id}`, updatedUser);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response;
    }
    throw new Error("Error inesperado al crear el usuario");
  }
};

export const deleteUser = async (id: number): Promise<boolean> => {
  try {
    const { status } = await axios.delete(`${API_URL}/${id}`);
    return status === 204;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response;
    }
    throw new Error("Error inesperado al crear el usuario");
  }
};
