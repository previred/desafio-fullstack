import { describe, it, expect, beforeEach } from "vitest";
import userService from "../../services/userService.mock";

beforeEach(async () => {
  const users = await userService.getAll();
  for (const user of users) {
    if (user.id >= 5) await userService.delete(user.id);
  }
});

describe("getAll", () => {
  it("retorna la lista de usuarios", async () => {
    const users = await userService.getAll();
    expect(users).toBeInstanceOf(Array);
    expect(users.length).toBeGreaterThan(0);
  });

  it("retorna una copia, no la referencia original", async () => {
    const users1 = await userService.getAll();
    const users2 = await userService.getAll();
    expect(users1).not.toBe(users2);
  });
});

describe("create", () => {
  it("crea un usuario y lo retorna con id", async () => {
    const newUser = await userService.create({
      nombres: "Test",
      apellidos: "Usuario",
      rut: 11111111,
      dv: "1",
      fechaNacimiento: "2000-01-01",
      correoElectronico: "test@test.cl",
      contrasena: "Hola123",
    });

    expect(newUser.id).toBeDefined();
    expect(newUser.nombres).toBe("Test");
  });

  it("el usuario creado aparece en getAll", async () => {
    await userService.create({
      nombres: "Test",
      apellidos: "Usuario",
      rut: 11111111,
      dv: "1",
      fechaNacimiento: "2000-01-01",
      correoElectronico: "test@test.cl",
      contrasena: "Hola123",
    });

    const users = await userService.getAll();
    const found = users.find((u) => u.correoElectronico === "test@test.cl");
    expect(found).toBeDefined();
  });
});

describe("update", () => {
  it("actualiza los datos del usuario", async () => {
    const updated = await userService.update(1, { nombres: "Nicolás Editado" });
    expect(updated.nombres).toBe("Nicolás Editado");
  });

  it("lanza error si el usuario no existe", async () => {
    await expect(userService.update(999, { nombres: "Test" })).rejects.toThrow(
      "Usuario con id 999 no encontrado",
    );
  });
});

describe("delete", () => {
  it("elimina el usuario correctamente", async () => {
    const created = await userService.create({
      nombres: "Para Eliminar",
      apellidos: "Test",
      rut: 22222222,
      dv: "2",
      fechaNacimiento: "2000-01-01",
      correoElectronico: "eliminar@test.cl",
      contrasena: "Password1",
    });

    await userService.delete(created.id);
    const users = await userService.getAll();
    const found = users.find((u) => u.id === created.id);
    expect(found).toBeUndefined();
  });

  it("lanza error si el usuario no existe", async () => {
    await expect(userService.delete(999)).rejects.toThrow(
      "Usuario con id 999 no encontrado",
    );
  });
});
