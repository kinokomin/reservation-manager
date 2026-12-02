import type { Reservation, ReservationStatus } from "../types/reservation";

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
  return (
    <div>
      <span>{`${reservation.name} `}</span>
      <span>{`${reservation.date} `}</span>
      <span>{`${reservation.time} `}</span>
      <span>{`${reservation.service} `}</span>
      <span>{`${reservation.status} `}</span>
      <label htmlFor={statusSelectId}>ステータス変更:</label>
      <select
        id={statusSelectId}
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
      <button type="button" onClick={() => onEdit(reservation.id)}>
        編集
      </button>
      <button
        type="button"
        onClick={() =>
          window.confirm(
            `${reservation.name}さんの予約を削除してもよろしいですか？`,
          ) && onDelete(reservation.id)
        }
      >
        削除
      </button>
    </div>
  );
}
