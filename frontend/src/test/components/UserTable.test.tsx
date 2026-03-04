import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import UserTable from "../../components/users/UserTable";
import type { User } from "../../types/user";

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

describe("UserTable - sin usuarios", () => {
  it("muestra mensaje de empty state", () => {
    render(<UserTable users={[]} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText("No se encontraron usuarios.")).toBeInTheDocument();
  });

  it("no muestra la tabla cuando no hay usuarios", () => {
    render(<UserTable users={[]} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });
});

describe("UserTable - con usuarios", () => {
  it("renderiza la tabla con los usuarios", () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("muestra el nombre completo de cada usuario", () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText("Nicolás Ignacio Díaz Gómez")).toBeInTheDocument();
    expect(screen.getByText("Valentina Muñoz Rojas")).toBeInTheDocument();
  });

  it("muestra el RUT formateado correctamente", () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText("12.345.678-9")).toBeInTheDocument();
    expect(screen.getByText("9.876.543-K")).toBeInTheDocument();
  });

  it("muestra la fecha formateada correctamente", () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText("15/05/1990")).toBeInTheDocument();
    expect(screen.getByText("22/11/1995")).toBeInTheDocument();
  });

  it("muestra el correo electrónico", () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText("nicolas@ejemplo.cl")).toBeInTheDocument();
  });

  it("muestra las iniciales en el avatar", () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText("ND")).toBeInTheDocument();
    expect(screen.getByText("VM")).toBeInTheDocument();
  });
});

describe("UserTable - acciones", () => {
  it("llama onEdit con el usuario correcto al hacer click en editar", () => {
    const onEdit = vi.fn();
    render(<UserTable users={mockUsers} onEdit={onEdit} onDelete={vi.fn()} />);

    const editButtons = screen.getAllByTitle("Editar");
    fireEvent.click(editButtons[0]);

    expect(onEdit).toHaveBeenCalledWith(mockUsers[0]);
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("llama onDelete con el usuario correcto al hacer click en eliminar", () => {
    const onDelete = vi.fn();
    render(
      <UserTable users={mockUsers} onEdit={vi.fn()} onDelete={onDelete} />,
    );

    const deleteButtons = screen.getAllByTitle("Eliminar");
    fireEvent.click(deleteButtons[0]);

    expect(onDelete).toHaveBeenCalledWith(mockUsers[0]);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it("tiene el número correcto de botones de editar y eliminar", () => {
    render(<UserTable users={mockUsers} onEdit={vi.fn()} onDelete={vi.fn()} />);

    expect(screen.getAllByTitle("Editar")).toHaveLength(2);
    expect(screen.getAllByTitle("Eliminar")).toHaveLength(2);
  });
});
