import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import UserTableRow from "./UserTableRow";

describe("UserTableRow", () => {
  it("ejecuta onEdit y onDelete con el id del usuario", async () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    const user = userEvent.setup();

    render(
      <UserTableRow
        user={{
          id: "123",
          name: "Ana Lopez",
          email: "ana@empresa.com",
          createdAt: "01 ene 2026",
        }}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[0]);
    await user.click(buttons[1]);

    expect(onEdit).toHaveBeenCalledWith("123");
    expect(onDelete).toHaveBeenCalledWith("123");
  });
});
