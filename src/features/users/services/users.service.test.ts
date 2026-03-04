import { beforeEach, describe, expect, it, vi } from "vitest";

type UsersService = typeof import("./users.service")["usersService"];

let usersService: UsersService;

beforeEach(async () => {
  vi.resetModules();
  ({ usersService } = await import("./users.service"));
});

describe("usersService", () => {
  it("crea un usuario y lo agrega al inicio", async () => {
    const created = await usersService.createUser({
      name: "Nuevo Usuario",
      email: "nuevo@empresa.com",
      createdAt: "04 mar 2026",
    });

    const users = await usersService.getUsers();

    expect(users[0].id).toBe(created.id);
    expect(users[0].name).toBe("Nuevo Usuario");
    expect(users[0].email).toBe("nuevo@empresa.com");
  });

  it("actualiza un usuario existente", async () => {
    const updated = await usersService.updateUser("1", {
      name: "Carlos Actualizado",
    });

    const users = await usersService.getUsers();
    const user = users.find((u) => u.id === "1");

    expect(updated.name).toBe("Carlos Actualizado");
    expect(user?.name).toBe("Carlos Actualizado");
  });

  it("lanza error al actualizar un usuario inexistente", async () => {
    await expect(
      usersService.updateUser("no-existe", { name: "X" })
    ).rejects.toThrow("Usuario no encontrado");
  });

  it("elimina un usuario existente", async () => {
    await usersService.deleteUser("1");
    const users = await usersService.getUsers();

    expect(users.some((u) => u.id === "1")).toBe(false);
  });
});
