import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import useUsers from "../../hooks/useUser";
import userService from "../../services/userService.mock";
import type { User } from "../../types/user";

vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock("../../services/userService.mock", () => ({
  default: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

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
    correoElectronico: "valentina@ejemplo.cl",
    contrasena: "Hola1234",
  },
];

const newUserData = {
  nombres: "Test",
  apellidos: "Usuario",
  rut: 11111111,
  dv: "1",
  fechaNacimiento: "2000-01-01",
  correoElectronico: "test@test.cl",
  contrasena: "hOLA1123",
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(userService.getAll).mockResolvedValue(mockUsers);
});

describe("useUsers - fetchUsers", () => {
  it("carga los usuarios al montar", async () => {
    const { result } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(result.current.users).toHaveLength(2);
    });
  });
  it("maneja error al cargar usuarios", async () => {
    vi.mocked(userService.getAll).mockRejectedValue(new Error("Error red"));

    const { result } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(result.current.error).toBe("Error al cargar los usuarios");
    });
  });
});

describe("useUsers - createUser", () => {
  it("agrega el usuario a la lista", async () => {
    const created = { id: 3, ...newUserData };
    vi.mocked(userService.create).mockResolvedValue(created);

    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.users).toHaveLength(2));

    await act(async () => {
      await result.current.createUser(newUserData);
    });

    expect(result.current.users).toHaveLength(3);
    expect(result.current.users[2].nombres).toBe("Test");
  });

  it("maneja error al crear usuario", async () => {
    vi.mocked(userService.create).mockRejectedValue(new Error("Error"));

    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.users).toHaveLength(2));

    await act(async () => {
      await result.current.createUser(newUserData);
    });

    expect(result.current.error).toBe("Error al crear el usuario");
  });
});

describe("useUsers - updateUser", () => {
  it("actualiza el usuario en la lista", async () => {
    const updated = { ...mockUsers[0], nombres: "Nicolás Editado" };
    vi.mocked(userService.update).mockResolvedValue(updated);

    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.users).toHaveLength(2));

    await act(async () => {
      await result.current.updateUser(1, { nombres: "Nicolás Editado" });
    });

    expect(result.current.users[0].nombres).toBe("Nicolás Editado");
  });

  it("maneja error al actualizar usuario", async () => {
    vi.mocked(userService.update).mockRejectedValue(new Error("Error"));

    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.users).toHaveLength(2));

    await act(async () => {
      await result.current.updateUser(1, { nombres: "Test" });
    });

    expect(result.current.error).toBe("Error al actualizar el usuario");
  });
});

describe("useUsers - deleteUser", () => {
  it("elimina el usuario de la lista", async () => {
    vi.mocked(userService.delete).mockResolvedValue(undefined);

    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.users).toHaveLength(2));

    await act(async () => {
      await result.current.deleteUser(1);
    });

    expect(result.current.users).toHaveLength(1);
    expect(result.current.users[0].id).toBe(2);
  });

  it("maneja error al eliminar usuario", async () => {
    vi.mocked(userService.delete).mockRejectedValue(new Error("Error"));

    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.users).toHaveLength(2));

    await act(async () => {
      await result.current.deleteUser(1);
    });

    expect(result.current.error).toBe("Error al eliminar el usuario");
  });
});
