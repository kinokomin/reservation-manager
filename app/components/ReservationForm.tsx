"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { DateString, TimeString, ServiceType } from "../types/reservation";
import validateReservationInput from "../lib/validation";
import { INPUT_FORM } from "../constants/style";

type ReservationFormProp = {
  onAdd: (
    name: string,
    date: DateString,
    time: TimeString,
    service: ServiceType,
    note: string,
  ) => void;
};
export default function ReservationForm({ onAdd }: ReservationFormProp) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [service, setService] = useState<ServiceType | "">("");
  const [note, setNote] = useState("");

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

    onAdd(
      name.trim(),
      date as DateString,
      time as TimeString,
      service as ServiceType,
      note,
    );

    setName("");
    setDate("");
    setTime("");
    setService("");
    setNote("");
  }

  return (
    <form
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="name-text" className="font-medium text-slate-700">
          氏名:
        </label>
        <input
          id="name-text"
          className={`${INPUT_FORM}`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={nameError !== ""}
          aria-describedby={nameError ? "name-error" : undefined}
        />
        {nameError && (
          <p id="name-error" role="alert" className="text-sm text-red-700">
            {nameError}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="date-input">予約日:</label>
        <input
          id="date-input"
          className={`${INPUT_FORM}`}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-invalid={dateError !== ""}
          aria-describedby={dateError ? "date-error" : undefined}
        />
        {dateError && (
          <p id="date-error" role="alert" className="text-sm text-red-700">
            {dateError}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="time-input">予約時間:</label>
        <input
          id="time-input"
          className={`${INPUT_FORM}`}
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          aria-invalid={timeError !== ""}
          aria-describedby={timeError ? "time-error" : undefined}
        />
        {timeError && (
          <p id="time-error" role="alert" className="text-sm text-red-700">
            {timeError}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="service-select">サービス:</label>
        <select
          id="service-select"
          className={`${INPUT_FORM}`}
          value={service}
          onChange={handleServiceChange}
          aria-invalid={serviceError !== ""}
          aria-describedby={serviceError ? "service-error" : undefined}
        >
          <option value="">サービスを選択してください</option>
          <option value="カット">カット</option>
          <option value="カラー">カラー</option>
          <option value="パーマ">パーマ</option>
          <option value="トリートメント">トリートメント</option>
        </select>
        {serviceError && (
          <p id="service-error" role="alert" className="text-sm text-red-700">
            {serviceError}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1 md:col-span-2">
        <label htmlFor="note-text">備考:</label>
        <textarea
          id="note-text"
          className={`${INPUT_FORM}`}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="
          rounded-lg w-full md:col-span-2 justify-center
          bg-blue-600 text-slate-50 px-3 py-2.5
          hover:bg-blue-700 hover:shadow-md 
          focus-visible:outline-2 focus-visible:outline-offset-2
        "
      >
        登録
      </button>
    </form>
  );
}
