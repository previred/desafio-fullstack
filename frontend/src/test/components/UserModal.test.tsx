import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import UserModal from "../../components/users/UserModal";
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

describe("UserModal - titulo", () => {
  it("muestra el titulo del modal", () => {
    render(
      <UserModal
        open={true}
        user={null}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByText("Crear Nuevo Usuario")).toBeInTheDocument();
  });

  it("muestra titulo editar cuando hay usuario", () => {
    render(
      <UserModal
        open={true}
        user={mockUser}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByText("Editar Usuario")).toBeInTheDocument();
  });
});

describe("UserModal - visibilidad", () => {
  it("se visualiza el modal cuando open es true", () => {
    render(
      <UserModal
        open={true}
        user={null}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByText("Crear Nuevo Usuario")).toBeInTheDocument();
  });

  it("no se muestra el modal cuando open es false", () => {
    render(
      <UserModal
        open={false}
        user={null}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.queryByText("Crear Nuevo Usuario")).not.toBeInTheDocument();
  });
});

describe("UserModal - formulario", () => {
  it("renderiza el formulario dentro del modal", () => {
    render(
      <UserModal
        open={true}
        user={null}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByLabelText("Nombres")).toBeInTheDocument();
    expect(screen.getByLabelText("Correo Electrónico")).toBeInTheDocument();
  });

  it("muestra boton actualizar cuando se esta editando", () => {
    render(
      <UserModal
        open={true}
        user={mockUser}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Actualizar" }),
    ).toBeInTheDocument();
  });
});
