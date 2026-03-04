import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import UserForm from "../../components/users/UserForm";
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

describe("UserForm - render", () => {
  it("renderiza todos los campos", () => {
    render(<UserForm onSubmit={vi.fn()} onCancel={vi.fn()} />);

    expect(screen.getByLabelText("Nombres")).toBeInTheDocument();
    expect(screen.getByLabelText("Apellidos")).toBeInTheDocument();
    expect(screen.getByLabelText("RUT (sin DV)")).toBeInTheDocument();
    expect(screen.getByLabelText("Dígito Verificador")).toBeInTheDocument();
    expect(screen.getByLabelText("Fecha de Nacimiento")).toBeInTheDocument();
    expect(screen.getByLabelText("Contraseña")).toBeInTheDocument();
    expect(screen.getByLabelText("Correo Electrónico")).toBeInTheDocument();
  });

  it("muestra boton crear", () => {
    render(<UserForm onSubmit={vi.fn()} onCancel={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Crear" })).toBeInTheDocument();
  });

  it("muestra boton actualizar", () => {
    render(<UserForm user={mockUser} onSubmit={vi.fn()} onCancel={vi.fn()} />);
    expect(
      screen.getByRole("button", { name: "Actualizar" }),
    ).toBeInTheDocument();
  });

  it("muestra label de contraseña opcional en modo edicion", () => {
    render(<UserForm user={mockUser} onSubmit={vi.fn()} onCancel={vi.fn()} />);
    expect(
      screen.getByLabelText("Nueva Contraseña (opcional)"),
    ).toBeInTheDocument();
  });
});

describe("UserForm - valores iniciales", () => {
  it("carga de los datos del usuario al editar", () => {
    render(<UserForm user={mockUser} onSubmit={vi.fn()} onCancel={vi.fn()} />);

    expect(screen.getByLabelText("Nombres")).toHaveValue("Nicolás Ignacio");
    expect(screen.getByLabelText("Apellidos")).toHaveValue("Díaz Gómez");
    expect(screen.getByLabelText("Correo Electrónico")).toHaveValue(
      "nicolas@ejemplo.cl",
    );
  });

  it("campos vacios en nuevo usuario", () => {
    render(<UserForm onSubmit={vi.fn()} onCancel={vi.fn()} />);

    expect(screen.getByLabelText("Nombres")).toHaveValue("");
    expect(screen.getByLabelText("Apellidos")).toHaveValue("");
    expect(screen.getByLabelText("Correo Electrónico")).toHaveValue("");
  });
});

describe("UserForm - acciones", () => {
  it("llama onCancel al hacer click en Cancelar", () => {
    const onCancel = vi.fn();
    render(<UserForm onSubmit={vi.fn()} onCancel={onCancel} />);

    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("llama onSubmit con los datos correctos", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<UserForm onSubmit={onSubmit} onCancel={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("Nombres"), {
      target: { name: "nombres", value: "Pedro" },
    });
    fireEvent.change(screen.getByLabelText("Apellidos"), {
      target: { name: "apellidos", value: "Jose" },
    });
    fireEvent.change(screen.getByLabelText("RUT (sin DV)"), {
      target: { name: "rut", value: "12345678" },
    });
    fireEvent.change(screen.getByLabelText("Dígito Verificador"), {
      target: { name: "dv", value: "9" },
    });
    fireEvent.change(screen.getByLabelText("Fecha de Nacimiento"), {
      target: { name: "fechaNacimiento", value: "1990-01-01" },
    });
    fireEvent.change(screen.getByLabelText("Contraseña"), {
      target: { name: "contrasena", value: "Hola1234" },
    });
    fireEvent.change(screen.getByLabelText("Correo Electrónico"), {
      target: { name: "correoElectronico", value: "pedro@test.cl" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Crear" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        nombres: "Pedro",
        apellidos: "Jose",
        rut: 12345678,
        dv: "9",
        fechaNacimiento: "1990-01-01",
        contrasena: "Hola1234",
        correoElectronico: "pedro@test.cl",
      });
    });
  });
});
