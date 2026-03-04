import { Suspense } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import UsersTable from "./UsersTable";
import {
  useDeleteUser,
  useUpdateUser,
  useUsers,
} from "../hooks/useUsers";

vi.mock("../../../theme/themeContext", () => ({
  useTheme: () => ({
    colors: { surface: "#111", border: "#333", text: "#fff" },
  }),
}));

vi.mock("../hooks/useUsers", () => ({
  useUsers: vi.fn(),
  useDeleteUser: vi.fn(),
  useUpdateUser: vi.fn(),
}));

const renderTable = (search = "") =>
  render(
    <Suspense fallback={<div>loading lazy</div>}>
      <UsersTable search={search} />
    </Suspense>
  );

describe("UsersTable", () => {
  it("muestra estado de carga cuando isLoading es true", () => {
    vi.mocked(useUsers).mockReturnValue({
      data: [],
      isLoading: true,
      error: null,
    } as ReturnType<typeof useUsers>);

    vi.mocked(useDeleteUser).mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as ReturnType<typeof useDeleteUser>);

    vi.mocked(useUpdateUser).mockReturnValue({
      mutateAsync: vi.fn(),
      isPending: false,
    } as ReturnType<typeof useUpdateUser>);

    renderTable();
    expect(screen.getByText("Cargando usuarios...")).toBeInTheDocument();
  });

  it("filtra por search y dispara delete mutation", async () => {
    const deleteMutate = vi.fn();
    const user = userEvent.setup();

    vi.mocked(useUsers).mockReturnValue({
      data: [
        {
          id: "1",
          name: "Carlos Mendoza",
          email: "carlos@empresa.com",
          createdAt: "15 nov 2025",
        },
        {
          id: "2",
          name: "Ana Lopez",
          email: "ana@empresa.com",
          createdAt: "01 dic 2025",
        },
      ],
      isLoading: false,
      error: null,
    } as ReturnType<typeof useUsers>);

    vi.mocked(useDeleteUser).mockReturnValue({
      mutate: deleteMutate,
      isPending: false,
    } as ReturnType<typeof useDeleteUser>);

    vi.mocked(useUpdateUser).mockReturnValue({
      mutateAsync: vi.fn(),
      isPending: false,
    } as ReturnType<typeof useUpdateUser>);

    renderTable("ana");

    expect(screen.getByText("Ana Lopez")).toBeInTheDocument();
    expect(screen.queryByText("Carlos Mendoza")).not.toBeInTheDocument();

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[1]);

    expect(deleteMutate).toHaveBeenCalledWith("2");
  });

  it("muestra not-found cuando no hay resultados para la busqueda", async () => {
    vi.mocked(useUsers).mockReturnValue({
      data: [
        {
          id: "1",
          name: "Carlos Mendoza",
          email: "carlos@empresa.com",
          createdAt: "15 nov 2025",
        },
      ],
      isLoading: false,
      error: null,
    } as ReturnType<typeof useUsers>);

    vi.mocked(useDeleteUser).mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as ReturnType<typeof useDeleteUser>);

    vi.mocked(useUpdateUser).mockReturnValue({
      mutateAsync: vi.fn(),
      isPending: false,
    } as ReturnType<typeof useUpdateUser>);

    renderTable("zzz");

    expect(await screen.findByText(/No hay resultados para:/)).toBeInTheDocument();
  });
});
