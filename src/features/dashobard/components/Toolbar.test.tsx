import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Toolbar from "./Toolbar";

vi.mock("../../../theme/themeContext", () => ({
  useTheme: () => ({
    colors: { border: "#ccc" },
    spacing: { xl: 16 },
  }),
}));

describe("Toolbar", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("aplica debounce de 500ms antes de ejecutar setSearch", async () => {
    vi.useFakeTimers();
    const setSearch = vi.fn();

    render(<Toolbar onCreate={vi.fn()} search="" setSearch={setSearch} />);

    const input = screen.getByPlaceholderText("Buscar por nombre o email...");
    fireEvent.change(input, { target: { value: "ana" } });

    expect(setSearch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(500);
    expect(setSearch).toHaveBeenCalledWith("ana");
  });

  it("limpia el input y dispara setSearch vacio al presionar clear", async () => {
    vi.useFakeTimers();
    const setSearch = vi.fn();
    const { container } = render(
      <Toolbar onCreate={vi.fn()} search="inicial" setSearch={setSearch} />
    );

    const input = screen.getByDisplayValue("inicial");
    const clearIcon = container.querySelector("svg.cursor-pointer");

    expect(clearIcon).toBeInTheDocument();
    fireEvent.click(clearIcon!);

    expect(input).toHaveValue("");
    expect(setSearch).toHaveBeenCalledWith("");
  });
});
