"use client";

import { useEffect, useState } from "react";
import type {
  Reservation,
  DateString,
  TimeString,
  ServiceType,
  ReservationStatus,
} from "../types/reservation";
import ReservationList from "./ReservationList";
import ReservationForm from "./ReservationForm";
import ReservationEditForm from "./ReservationEditForm";
import { H2, ROUNDED_BORDER } from "../constants/style";

type LoadStatus = "loading" | "success" | "failed";

const initialData: Reservation[] = [
  {
    id: "001",
    name: "山田 太郎",
    date: "2026-12-01",
    time: "14:00",
    service: "カット",
    status: "受付中",
  },
  {
    id: "002",
    name: "佐藤 花子",
    date: "2026-12-02",
    time: "10:30",
    service: "カラー",
    status: "確定",
  },
  {
    id: "003",
    name: "鈴木 一郎",
    date: "2026-12-03",
    time: "16:00",
    service: "カット",
    status: "キャンセル",
  },
];
const STORAGE_KEY = "reservation-manager";

function isReservation(parsed: unknown): parsed is Reservation {
  if (parsed !== null && typeof parsed === "object") {
    return (
      "id" in parsed &&
      typeof parsed.id === "string" &&
      "name" in parsed &&
      typeof parsed.name === "string" &&
      "date" in parsed &&
      typeof parsed.date === "string" &&
      /^\d+-\d+-\d+$/.test(parsed.date) &&
      "time" in parsed &&
      typeof parsed.time === "string" &&
      /^\d+:\d+$/.test(parsed.time) &&
      "service" in parsed &&
      typeof parsed.service === "string" &&
      (parsed.service === "カット" ||
        parsed.service === "カラー" ||
        parsed.service === "パーマ" ||
        parsed.service === "トリートメント") &&
      "status" in parsed &&
      typeof parsed.status === "string" &&
      (parsed.status === "受付中" ||
        parsed.status === "確定" ||
        parsed.status === "キャンセル") &&
      (!("note" in parsed) ||
        typeof parsed.note === "string" ||
        typeof parsed.note === "undefined")
    );
  }
  return false;
}

export default function ReservationManager() {
  const [reservation, setReservation] = useState<Reservation[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | ReservationStatus>(
    "all",
  );
  const [dateFilter, setDateFilter] = useState("");
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");

  const editingReservation = reservation.find((item) => item.id === editingId);
  const visibleReservations =
    statusFilter === "all" && dateFilter === ""
      ? reservation
      : statusFilter === "all"
        ? reservation.filter((item) => item.date === dateFilter)
        : dateFilter === ""
          ? reservation.filter((item) => item.status === statusFilter)
          : reservation.filter(
            (item) =>
              item.date === dateFilter && item.status === statusFilter,
          );


  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData === null) {
        setReservation(initialData);
        setLoadStatus("success");
        return;
      }
      const parsed: unknown = JSON.parse(savedData);

      if (!Array.isArray(parsed)) {
        throw new Error("不正なデータ(非配列)");
      } else {
        if (parsed.every(isReservation)) {
          setReservation(parsed);
          setLoadStatus("success");
          return;
        }
        throw new Error("不正なデータ(型相違)");
      }
    } catch (error) {
      setReservation(initialData);
      setLoadStatus("failed");
      console.log(error);
    }
  }, []);

  useEffect(() => {
    if (loadStatus !== "success") return;
    try {
      const json = JSON.stringify(reservation);
      localStorage.setItem(STORAGE_KEY, json);
    } catch (error) {
      window.alert(`${error}により、データの保存に失敗しました。`);
    }
  }, [loadStatus, reservation]);


  function handleAdd(
    name: string,
    date: DateString,
    time: TimeString,
    service: ServiceType,
    note: string,
  ) {
    const newReservation: Reservation = {
      id: crypto.randomUUID(),
      name: name,
      date: date,
      time: time,
      service: service,
      status: "受付中",
      note: note,
    };

    setReservation((prev) => [...prev, newReservation]);
  }
  function handleDelete(id: string) {
    setReservation((prev) => prev.filter((item) => item.id !== id));
    if (editingReservation !== undefined && id === editingReservation.id) {
      setEditingId(null);
    }
  }
  function handleEdit(id: string) {
    const found = reservation.find((item) => item.id === id);
    setEditingId(found ? found.id : null);
  }
  function handleSave(
    name: string,
    date: DateString,
    time: TimeString,
    service: ServiceType,
    note: string | undefined,
  ) {
    if (editingReservation !== undefined) {
      setReservation((prev) =>
        prev.map((item) =>
          item.id === editingReservation.id
            ? {
              ...item,
              name: name,
              date: date,
              time: time,
              service: service,
              note: note,
            }
            : item,
        ),
      );
    }
    setEditingId(null);
  }
  function handleCancel() {
    setEditingId(null);
  }
  function handleChangeStatus(id: string, status: ReservationStatus) {
    setReservation((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
            ...item,
            status: status,
          }
          : item,
      ),
    );
  }
  function resetFilter() {
    setDateFilter("");
    setStatusFilter("all");
  }

  return (
    <div>
      {loadStatus === "failed" && (
        <p role="alert" className="text-sm text-red-700">
          保存済みデータの読み込みに失敗しました。元のデータを保護するため、自動保存を停止しています。
        </p>
      )}
      <h2 className={H2}>新規予約</h2>
      <ReservationForm onAdd={handleAdd} />
      <h2 className={H2}>予約フィルター</h2>
      <div className="flex flex-col md:flex-row md:items-end w-full md:w-auto whitespace-nowrap gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="reservation-status-filter">ステータス</label>
          <select
            id="reservation-status-filter"
            className={`${ROUNDED_BORDER} h-10 p-2`}
            value={statusFilter}
            onChange={(e) => {
              if (
                e.target.value === "受付中" ||
                e.target.value === "確定" ||
                e.target.value === "キャンセル" ||
                e.target.value === "all"
              )
                setStatusFilter(e.target.value);
            }}
          >
            <option value="all">すべて</option>
            <option value="受付中">受付中</option>
            <option value="確定">確定</option>
            <option value="キャンセル">キャンセル</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="reservation-date-filter">日付</label>
          <input
            type="date"
            id="reservation-date-filter"
            className={`${ROUNDED_BORDER} h-10 p-2`}
            value={dateFilter}
            onChange={(e) => {
              if (
                e.target.value.match(/^\d+-\d+-\d+$/) ||
                e.target.value === ""
              ) {
                setDateFilter(e.target.value);
              }
            }}
          />
        </div>
        <button
          type="button"
          className={`
            ${ROUNDED_BORDER} h-10 px-4
            hover:bg-slate-200 focus-visible:ring-offset-2
          `}
          onClick={resetFilter}
        >
          リセット
        </button>
      </div>
      <h2 className={H2}>予約一覧</h2>
      <ReservationList
        reservations={visibleReservations}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onChangeStatus={handleChangeStatus}
      />
      {editingReservation !== undefined && (
        <ReservationEditForm
          key={editingReservation.id}
          reservation={editingReservation}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
