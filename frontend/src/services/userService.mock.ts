import type { User, UserFormData } from "../types/user";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

const mockUsers: User[] = [
  {
    id: 1,
    nombres: "Nicolás Ignacio",
    apellidos: "Díaz Gómez",
    rut: 12345678,
    dv: "9",
    fechaNacimiento: "1990-05-15",
    correoElectronico: "nicolas@ejemplo.cl",
    contrasena: "Hola1234",
  },
  {
    id: 2,
    nombres: "Valentina",
    apellidos: "Muñoz Rojas",
    rut: 9876543,
    dv: "K",
    fechaNacimiento: "1995-11-22",
    correoElectronico: "valentina.munoz@ejemplo.cl",
    contrasena: "Hola1234",
  },
];

let nextId = 3;

const userService = {
  async getAll(): Promise<User[]> {
    await delay(400);
    return [...mockUsers];
  },
  async create(data: UserFormData): Promise<User> {
    await delay(500);
    const newUser: User = { id: nextId++, ...data };
    mockUsers.push(newUser);
    return { ...newUser };
  },

  async update(id: number, data: Partial<UserFormData>): Promise<User> {
    await delay(500);
    const index = mockUsers.findIndex((u) => u.id === id);
    if (index === -1) throw new Error(`Usuario con id ${id} no encontrado`);
    mockUsers[index] = { ...mockUsers[index], ...data };
    return { ...mockUsers[index] };
  },

  async delete(id: number): Promise<void> {
    await delay(400);
    const index = mockUsers.findIndex((u) => u.id === id);
    if (index === -1) throw new Error(`Usuario con id ${id} no encontrado`);
    mockUsers.splice(index, 1);
  },
};

export default userService;
