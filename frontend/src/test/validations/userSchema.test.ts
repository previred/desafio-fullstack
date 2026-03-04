import { describe, it, expect } from "vitest";
import { userSchema } from "../../validations/userSchema";
import * as yup from "yup";

const validData = {
  nombres: "Nicolás Ignacio",
  apellidos: "Díaz Gómez",
  rut: 12345678,
  dv: "9",
  fechaNacimiento: "1990-05-15",
  correoElectronico: "nicolas@ejemplo.cl",
  contrasena: "Password1",
};

const getError = async (field: string, value: unknown) => {
  try {
    await userSchema(false).validate(
      { ...validData, [field]: value },
      { abortEarly: false },
    );
    return null;
  } catch (err) {
    if (err instanceof yup.ValidationError) {
      const error = err.inner.find((e) => e.path === field);
      return error?.message ?? null;
    }
    return null;
  }
};

describe("userSchema - nombres", () => {
  it("acepta un nombre valido", async () => {
    const error = await getError("nombres", "Juan Andrés");
    expect(error).toBeNull();
  });

  it("rechaza nombre vacio", async () => {
    const error = await getError("nombres", "");
    expect(error).toBe("El nombre es requerido");
  });

  it("rechaza nombre con menos de 3 caracteres", async () => {
    const error = await getError("nombres", "Jo");
    expect(error).toBe("El nombre debe tener al menos 3 caracteres");
  });
});

describe("userSchema - apellidos", () => {
  it("acepta apellidos validos", async () => {
    const error = await getError("apellidos", "González Pérez");
    expect(error).toBeNull();
  });

  it("rechaza apellidos vacioss", async () => {
    const error = await getError("apellidos", "");
    expect(error).toBe("El apellido es requerido");
  });

  it("rechaza apellidos con menos de 3 caracteres", async () => {
    const error = await getError("apellidos", "Go");
    expect(error).toBe("El apellido debe tener al menos 3 caracteres");
  });
});

describe("userSchema - rut", () => {
  it("acepta RUT de 7 dígitos", async () => {
    const error = await getError("rut", 1234567);
    expect(error).toBeNull();
  });

  it("acepta RUT de 8 dígitos", async () => {
    const error = await getError("rut", 12345678);
    expect(error).toBeNull();
  });

  it("rechaza RUT con menos de 7 dígitos", async () => {
    const error = await getError("rut", 123456);
    expect(error).toBe("El RUT debe tener al menos 7 dígitos");
  });

  it("rechaza RUT con más de 8 dígitos", async () => {
    const error = await getError("rut", 123456789);
    expect(error).toBe("El RUT no puede tener más de 8 dígitos");
  });
});

describe("userSchema - dv", () => {
  it("acepta DV numérico", async () => {
    const error = await getError("dv", "9");
    expect(error).toBeNull();
  });

  it("acepta DV con K mayúscula", async () => {
    const error = await getError("dv", "K");
    expect(error).toBeNull();
  });

  it("acepta DV con k minúscula", async () => {
    const error = await getError("dv", "k");
    expect(error).toBeNull();
  });

  it("rechaza DV vacío", async () => {
    const error = await getError("dv", "");
    expect(error).toBe("El dígito verificador es requerido");
  });

  it("rechaza DV con letra inválida", async () => {
    const error = await getError("dv", "A");
    expect(error).toBe("El DV debe ser un número o la letra K");
  });
});

describe("userSchema - fechaNacimiento", () => {
  it("rechaza fecha vacía", async () => {
    const error = await getError("fechaNacimiento", "");
    expect(error).toBe("La fecha de nacimiento es requerida");
  });
});

describe("userSchema - correoElectronico", () => {
  it("acepta correo válido", async () => {
    const error = await getError("correoElectronico", "test@correo.cl");
    expect(error).toBeNull();
  });

  it("rechaza correo vacío", async () => {
    const error = await getError("correoElectronico", "");
    expect(error).toBe("El correo electrónico es requerido");
  });
});

describe("userSchema - contrasena al CREAR", () => {
  it("acepta contraseña valida", async () => {
    const error = await getError("contrasena", "Password1");
    expect(error).toBeNull();
  });

  it("rechaza contraseña vacia", async () => {
    const error = await getError("contrasena", "");
    expect(error).toBe("La contraseña es requerida");
  });

  it("rechaza contraseña con menos de 6 caracteres", async () => {
    const error = await getError("contrasena", "Pa1");
    expect(error).toBe("Mínimo 6 caracteres");
  });
});
