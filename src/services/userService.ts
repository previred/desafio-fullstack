import { usersMock } from "../mocks/usersMock";
import type { User } from "../types/User";

let users: User[] = [...usersMock];

export const getUsers = async (): Promise<User[]> => {
  return Promise.resolve(users);
};

export const createUser = async (user: User): Promise<User> => {
  const newUser = { ...user, id: Date.now() };
  users.push(newUser);
  return Promise.resolve(newUser);
};

export const updateUser = async (id: number, user: User): Promise<User> => {
  users = users.map(u => (u.id === id ? { ...user, id } : u));
  return Promise.resolve(user);
};

export const deleteUser = async (id: number): Promise<void> => {
  users = users.filter(u => u.id !== id);
  return Promise.resolve();
};