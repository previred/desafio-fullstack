import { describe, it, expect } from "vitest";
import { formatRut, formatDate } from "../../utils/format";

describe("formatRut", () => {
  it("formatea RUT de 8 dígitos correctamente", () => {
    expect(formatRut(12345678, "9")).toBe("12.345.678-9");
  });

  it("formatea RUT de 7 dígitos correctamente", () => {
    expect(formatRut(1234567, "K")).toBe("1.234.567-K");
  });

  it("formatea RUT con DV k minúscula", () => {
    expect(formatRut(9876543, "k")).toBe("9.876.543-k");
  });
});

describe("formatDate", () => {
  it("formatea fecha correctamente", () => {
    expect(formatDate("1990-05-15")).toBe("15/05/1990");
  });

  it("retorna - si la fecha está vacía", () => {
    expect(formatDate("")).toBe("-");
  });

  it("formatea fecha con día y mes de un dígito", () => {
    expect(formatDate("2000-01-05")).toBe("05/01/2000");
  });
});
