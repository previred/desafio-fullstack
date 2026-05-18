import type { User, UserFormData } from "../types";

export function listUsers(): Promise<User[]>;
export function createUser(payload: UserFormData): Promise<User>;
export function updateUser(id: number, payload: UserFormData): Promise<User>;
export function deleteUser(id: number): Promise<void>;
