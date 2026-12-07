import type { Reservation, ReservationStatus } from "../types/reservation";
import { ROUNDED_BORDER } from "../constants/style";

type ReservationItemProps = {
  reservation: Reservation;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onChangeStatus: (id: string, status: ReservationStatus) => void;
};

export default function ReservationItem({
  reservation,
  onDelete,
  onEdit,
  onChangeStatus,
}: ReservationItemProps) {
  const statusSelectId = `change-status-${reservation.id}`;
  const statusStyles: Record<ReservationStatus, string> = {
    受付中: "bg-amber-100 text-amber-800 rounded-full p-2",
    確定: "bg-green-100 text-green-800 rounded-full p-2",
    キャンセル: "bg-slate-200 text-slate-700 rounded-full p-2",
  };
  return (
    <div className="flex flex-col px-1 py-1">
      <div className="flex flex-row justify-between">
        <span className="text-xl font-bold">{`${reservation.name} `}</span>
        <span className={`${statusStyles[reservation.status]}`}>
          {`${reservation.status} `}
        </span>
      </div>
      <div className="flex flex-row flex-wrap gap-2 py-1">
        <span>{`${reservation.date} `}</span>
        <span>{`${reservation.time} `}</span>
        <span>{`${reservation.service} `}</span>
      </div>
      <div className="flex flex-row flex-wrap items-end justify-between gap-2">
        <div className="flex flex-col">
          <label
            htmlFor={statusSelectId}
            className="text-sm text-slate-800 px-2"
          >
            ステータス変更
          </label>
          <select
            id={statusSelectId}
            className={`${ROUNDED_BORDER} p-2`}
            value={reservation.status}
            onChange={(e) => {
              if (
                e.target.value === "受付中" ||
                e.target.value === "確定" ||
                e.target.value === "キャンセル"
              ) {
                onChangeStatus(reservation.id, e.target.value);
              }
            }}
          >
            <option value="受付中">受付中</option>
            <option value="確定">確定</option>
            <option value="キャンセル">キャンセル</option>
          </select>
        </div>
        <div className="flex flex-row flex-wrap gap-2 ml-auto">
          <button
            type="button"
            className="
              rounded-lg bg-blue-50 text-blue-800 px-4 py-2
              hover:bg-blue-100
            "
            onClick={() => onEdit(reservation.id)}
          >
            編集
          </button>
          <button
            type="button"
            className="
              rounded-lg bg-red-50 text-red-800 px-4 py-2
              hover:bg-red-100
            "
            onClick={() =>
              window.confirm(
                `${reservation.name}さんの予約を削除してもよろしいですか？`,
              ) && onDelete(reservation.id)
            }
          >
            削除
          </button>
        </div>
      </div>
    </div>
  );
}
