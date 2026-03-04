import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import DeleteUserDialog from "../../components/users/DeleteUserDialog";
import type { User } from "../../types/user";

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

describe("DeleteUserDialog - render", () => {
  it("muestra el titulo del modal", () => {
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    expect(screen.getByText("Eliminar usuario")).toBeInTheDocument();
  });

  it("muestra el nombre completo del usuario", () => {
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    expect(screen.getByText(/Nicolás Ignacio Díaz Gómez/)).toBeInTheDocument();
  });

  it("muestra advertencia en eliminar", () => {
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    expect(
      screen.getByText("Esta acción no se puede deshacer."),
    ).toBeInTheDocument();
  });

  it("no muestra el modal cuando open es false", () => {
    render(
      <DeleteUserDialog
        open={false}
        user={mockUser}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    expect(screen.queryByText("Eliminar usuario")).not.toBeInTheDocument();
  });
});

describe("DeleteUserDialog - botones", () => {
  it("muestra boton Cancelar y Eliminar", () => {
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Cancelar" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Eliminar" }),
    ).toBeInTheDocument();
  });

  it("llama onClose al hacer click en Cancelar", () => {
    const onClose = vi.fn();
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        onClose={onClose}
        onConfirm={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("llama onConfirm al hacer click en Eliminar", () => {
    const onConfirm = vi.fn().mockResolvedValue(undefined);
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        onClose={vi.fn()}
        onConfirm={onConfirm}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});

describe("DeleteUserDialog - loading", () => {
  it("muestra Eliminando... cuando loading es true", () => {
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        loading={true}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    expect(screen.getByText("Eliminando...")).toBeInTheDocument();
  });

  it("deshabilita botones cuando loading es true", () => {
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        loading={true}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Cancelar" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Eliminando..." }),
    ).toBeDisabled();
  });

  it("habilita botones cuando loading es false", () => {
    render(
      <DeleteUserDialog
        open={true}
        user={mockUser}
        loading={false}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Cancelar" })).not.toBeDisabled();
    expect(screen.getByRole("button", { name: "Eliminar" })).not.toBeDisabled();
  });
});
