import type { UserRow } from "../types/users.interface";
import { users as seedUsers } from "../../../shared/data/users";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

let db: UserRow[] = [...seedUsers];

const genId = () => (crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()));

export type CreateUserInput = Omit<UserRow, "id">;
export type UpdateUserInput = Partial<Omit<UserRow, "id">>;

export const usersService = {
    getUsers: async (): Promise<UserRow[]> => {
        await delay(500);
        return [...db];
    },

    createUser: async (payload: CreateUserInput): Promise<UserRow> => {
        await delay(200);

        const newUser: UserRow = {
            id: genId(),
            ...payload,
        };

        db = [newUser, ...db];
        return newUser;
    },

    updateUser: async (id: string, payload: UpdateUserInput): Promise<UserRow> => {
        await delay(200);

        const idx = db.findIndex((u) => u.id === id);
        if (idx === -1) {
            throw new Error("Usuario no encontrado");
        }

        const updated: UserRow = { ...db[idx], ...payload, id };
        db = db.map((u) => (u.id === id ? updated : u));

        return updated;
    },

    deleteUser: async (id: string): Promise<void> => {
        await delay(200);

        const exists = db.some((u) => u.id === id);
        if (!exists) {
            throw new Error("Usuario no encontrado");
        }

        db = db.filter((u) => u.id !== id);
    },
};