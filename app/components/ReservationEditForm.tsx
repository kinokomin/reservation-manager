"use client";

import type {
  Reservation,
  DateString,
  TimeString,
  ServiceType,
} from "../types/reservation";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import validateReservationInput from "../lib/validation";

type ReservationEditFormProps = {
  reservation: Reservation;
  onSave: (
    name: string,
    date: DateString,
    time: TimeString,
    service: ServiceType,
    note?: string,
  ) => void;
  onCancel: () => void;
};

export default function ReservationEditForm({
  reservation,
  onSave,
  onCancel,
}: ReservationEditFormProps) {
  const [name, setName] = useState(reservation.name);
  const [date, setDate] = useState(reservation.date.toString());
  const [time, setTime] = useState(reservation.time.toString());
  const [service, setService] = useState<ServiceType | "">(reservation.service);
  const [note, setNote] = useState(reservation.note ?? "");

  const [nameError, setNameError] = useState("");
  const [dateError, setDateError] = useState("");
  const [timeError, setTimeError] = useState("");
  const [serviceError, setServiceError] = useState("");

  function handleServiceChange(e: ChangeEvent<HTMLSelectElement>) {
    const value = e.currentTarget.value;
    if (value === "") {
      setService("");
      return;
    }
    if (
      value === "カット" ||
      value === "カラー" ||
      value === "パーマ" ||
      value === "トリートメント"
    ) {
      setService(value);
    }
  }
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationResult = validateReservationInput({
      name,
      date,
      time,
      service,
    });

    setNameError(validationResult.name);
    setDateError(validationResult.date);
    setTimeError(validationResult.time);
    setServiceError(validationResult.service);

    const hasError = Object.values(validationResult).some(
      (value) => value !== "",
    );
    if (hasError) return;

    onSave(
      name.trim(),
      date as DateString,
      time as TimeString,
      service as ServiceType,
      note,
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="edit-name-text">氏名:</label>
      <input
        id="edit-name-text"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-invalid={nameError !== ""}
        aria-describedby={nameError ? "edit-name-error" : undefined}
      />
      {nameError && <p id="edit-name-error" role="alert">{nameError}</p>}
      <label htmlFor="edit-date-input">予約日:</label>
      <input
        id="edit-date-input"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        aria-invalid={dateError !== ""}
        aria-describedby={dateError ? "edit-date-error" : undefined}
      />
      {dateError && <p id="edit-date-error" role="alert">{dateError}</p>}
      <label htmlFor="edit-time-input">予約時間:</label>
      <input
        id="edit-time-input"
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        aria-invalid={timeError !== ""}
        aria-describedby={timeError ? "edit-time-error" : undefined}
      />
      {timeError && <p id="edit-time-error" role="alert">{timeError}</p>}
      <label htmlFor="edit-service-select">サービス:</label>
      <select
        id="edit-service-select"
        value={service}
        onChange={handleServiceChange}
        aria-invalid={serviceError !== ""}
        aria-describedby={serviceError ? "edit-service-error" : undefined}
      >
        <option value="">サービスを選択してください</option>
        <option value="カット">カット</option>
        <option value="カラー">カラー</option>
        <option value="パーマ">パーマ</option>
        <option value="トリートメント">トリートメント</option>
      </select>
      {serviceError && <p id="edit-service-error" role="alert">{serviceError}</p>}
      <label htmlFor="edit-note-text">備考:</label>
      <textarea
        id="edit-note-text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button type="submit">変更</button>
      <button type="button" onClick={onCancel}>
        キャンセル
      </button>
    </form>
  );
}
