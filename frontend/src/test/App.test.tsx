import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import type { User } from "../types/user";

vi.mock("../hooks/useUser");
vi.mock("react-hot-toast", () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

import useUsers from "../hooks/useUser";
import App from "../App";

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

const mockUseUsers = {
  users: mockUsers,
  loading: false,
  error: null,
  fetchUsers: vi.fn(),
  createUser: vi.fn().mockResolvedValue(undefined),
  updateUser: vi.fn().mockResolvedValue(undefined),
  deleteUser: vi.fn().mockResolvedValue(undefined),
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(useUsers).mockReturnValue(mockUseUsers);
});

describe("App - render inicial", () => {
  it("muestra el titulo principal", () => {
    render(<App />);
    expect(screen.getByText("Mantenedor de Usuarios")).toBeInTheDocument();
  });

  it("muestra el boton de nuevo usuario", () => {
    render(<App />);
    expect(screen.getByText("+ Nuevo usuario")).toBeInTheDocument();
  });

  it("muestra el input de busqueda", () => {
    render(<App />);
    expect(
      screen.getByPlaceholderText("Buscar por nombre, correo o RUT..."),
    ).toBeInTheDocument();
  });

  it("muestra los usuarios en la tabla", () => {
    render(<App />);
    expect(screen.getByText("Nicolás Ignacio Díaz Gómez")).toBeInTheDocument();
    expect(screen.getByText("Valentina Muñoz Rojas")).toBeInTheDocument();
  });
});

describe("App - busqueda", () => {
  it("filtra usuarios por nombre", () => {
    render(<App />);
    fireEvent.change(
      screen.getByPlaceholderText("Buscar por nombre, correo o RUT..."),
      { target: { value: "Nicolás" } },
    );
    expect(screen.getByText("Nicolás Ignacio Díaz Gómez")).toBeInTheDocument();
    expect(screen.queryByText("Valentina Muñoz Rojas")).not.toBeInTheDocument();
  });

  it("filtra usuarios por correo", () => {
    render(<App />);
    fireEvent.change(
      screen.getByPlaceholderText("Buscar por nombre, correo o RUT..."),
      { target: { value: "valentina@" } },
    );
    expect(
      screen.queryByText("Nicolás Ignacio Díaz Gómez"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Valentina Muñoz Rojas")).toBeInTheDocument();
  });

  it("muestra todos los usuarios si la busqueda esta vacia", () => {
    render(<App />);
    const input = screen.getByPlaceholderText(
      "Buscar por nombre, correo o RUT...",
    );
    fireEvent.change(input, { target: { value: "Nicolás" } });
    fireEvent.change(input, { target: { value: "" } });
    expect(screen.getByText("Nicolás Ignacio Díaz Gómez")).toBeInTheDocument();
    expect(screen.getByText("Valentina Muñoz Rojas")).toBeInTheDocument();
  });
});

describe("App - modal crear", () => {
  it("se abre el modal al presionar nuevo usuario", () => {
    render(<App />);
    fireEvent.click(screen.getByText("+ Nuevo usuario"));
    expect(screen.getByText("Crear Nuevo Usuario")).toBeInTheDocument();
  });

  it("cierra el modal al hacer click en cancelar", () => {
    render(<App />);
    fireEvent.click(screen.getByText("+ Nuevo usuario"));
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(screen.queryByText("Crear Nuevo Usuario")).not.toBeInTheDocument();
  });
});

describe("App - modal editar", () => {
  it("se abre el modal de edicion cuando se presiona boton de editar", () => {
    render(<App />);
    const editButtons = screen.getAllByTitle("Editar");
    fireEvent.click(editButtons[0]);
    expect(screen.getByText("Editar Usuario")).toBeInTheDocument();
  });
});

describe("App - modal eliminar", () => {
  it("abre el modal de confirmacion de eliminacion", () => {
    render(<App />);
    const deleteButtons = screen.getAllByTitle("Eliminar");
    fireEvent.click(deleteButtons[0]);
    expect(screen.getByText("Eliminar usuario")).toBeInTheDocument();
  });

  it("llama deleteUser al confirmar eliminacion", async () => {
    render(<App />);
    const deleteButtons = screen.getAllByTitle("Eliminar");
    fireEvent.click(deleteButtons[0]);
    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));

    await waitFor(() => {
      expect(mockUseUsers.deleteUser).toHaveBeenCalledWith(1);
    });
  });
});
