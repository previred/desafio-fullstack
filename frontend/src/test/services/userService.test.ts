import { describe, it, expect, beforeEach } from "vitest";
import MockAdapter from "axios-mock-adapter";
import userService from "../../services/userService";
import type { User, UserFormData } from "../../types/user";
import { api } from "../../services/userService"; 

const mock = new MockAdapter(api);

const mockUser: User = {
  id: 1,
  nombres: "Nicolás Ignacio",
  apellidos: "Díaz Gómez",
  rut: 12345678,
  dv: "9",
  fechaNacimiento: "1990-05-15",
  correoElectronico: "nicolas@ejemplo.cl",
  contrasena: "Hola1234",
};

const newUserData: UserFormData = {
  nombres: "Valentina",
  apellidos: "Muñoz Rojas",
  rut: 9876543,
  dv: "K",
  fechaNacimiento: "1995-11-22",
  correoElectronico: "valentina@ejemplo.cl",
  contrasena: "Hola1234",
};

beforeEach(() => {
  mock.reset();
});

describe("userService - getAll", () => {
  it("retorna la lista de todos los usuarios", async () => {
    mock.onGet("/users").reply(200, [mockUser]);

    const users = await userService.getAll();
    expect(users).toHaveLength(1);
    expect(users[0].nombres).toBe("Nicolás Ignacio");
  });

  it("error si el servidor falla", async () => {
    mock.onGet("/users").reply(500);

    await expect(userService.getAll()).rejects.toThrow();
  });
});

describe("userService - create", () => {
  it("creacion de usuario", async () => {
    const created = { id: 2, ...newUserData };
    mock.onPost("/users").reply(201, created);

    const result = await userService.create(newUserData);
    expect(result.id).toBe(2);
    expect(result.nombres).toBe("Valentina");
  });

  it("error si el servidor falla", async () => {
    mock.onPost("/users").reply(500);

    await expect(userService.create(newUserData)).rejects.toThrow();
  });
});

describe("userService - update", () => {
  it("actualiza el usuario y lo retorna", async () => {
    const updated = { ...mockUser, nombres: "Nicolás Editado" };
    mock.onPut("/users/1").reply(200, updated);

    const result = await userService.update(1, { nombres: "Nicolás Editado" });
    expect(result.nombres).toBe("Nicolás Editado");
  });

  it("error en el servidor si no se encuentra usuario editado", async () => {
    mock.onPut("/users/999").reply(404);

    await expect(
      userService.update(999, { nombres: "Test" })
    ).rejects.toThrow();
  });
});

describe("userService - delete", () => {
  it("elimina el usuario correctamente", async () => {
    mock.onDelete("/users/1").reply(204);

    await expect(userService.delete(1)).resolves.not.toThrow();
  });

  it("error de servidor si el usuario no existe", async () => {
    mock.onDelete("/users/999").reply(404);

    await expect(userService.delete(999)).rejects.toThrow();
  });
});