import { beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent, {type UserEvent } from "@testing-library/user-event";

import ReservationManager from "./ReservationManager";

beforeEach(() => {
  localStorage.clear();
});

async function createTestReservation(user: UserEvent){
  render(<ReservationManager />);

  const nameInput = screen.getByRole("textbox", {
    name: "氏名:"
  });
  await user.type(nameInput, "テスト太郎");

  const dateInput = screen.getByLabelText("予約日:");
  await user.type(dateInput, "2026-12-10");

  const timeInput = screen.getByLabelText("予約時間:");
  await user.type(timeInput, "13:00");

  const serviceInput = screen.getByLabelText("サービス:");
  await user.selectOptions(serviceInput, "カット");

  await user.click((screen.getByRole("button", {
    name: "登録"
  })));
}
describe("予約管理機能", () => {
  test("予約を追加できる", async () => {
    const user = userEvent.setup();
    
    await createTestReservation(user);

    expect(screen.getByText("テスト太郎")).toBeInTheDocument();
  });
  
  test("予約を編集できる", async () => {
    const user = userEvent.setup();

    await createTestReservation(user);

    const row = screen.getByText("テスト太郎").closest("li");
    const editButton = within(row!).getByRole("button", {
      name: "編集",
    });
    await user.click(editButton);

    const updateButton = screen.getByRole("button",{
      name: "変更",
    });
    const editForm = updateButton.closest("form");

    const editNameInput = within(editForm!).getByLabelText("氏名:");

    await user.clear(editNameInput);
    await user.type(editNameInput, "テスト花子");

    await user.click(updateButton);

    expect(
      screen.queryByText("テスト太郎")
    ).not.toBeInTheDocument();

    expect(
      screen.getByText("テスト花子")
    ).toBeInTheDocument();
  });

  test("予約を削除できる", async () => {
    const user = userEvent.setup();

    await createTestReservation(user);

    const row = screen.getByText("テスト太郎").closest("li");
    const deleteButton = within(row!).getByRole("button", {
      name: "削除",
    });
    const confirmSpy = vi
      .spyOn(window, "confirm")
      .mockReturnValue(true);

    await user.click(deleteButton);

    expect(confirmSpy).toHaveBeenCalled();

    expect(
      screen.queryByText("テスト太郎")
    ).not.toBeInTheDocument();

  });

});
