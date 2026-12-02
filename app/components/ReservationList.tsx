import ReservationItem from "./ReservationItem";
import type { Reservation, ReservationStatus } from "../types/reservation";

type ReservationListProps = {
  reservations: Reservation[];
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onChangeStatus: (id: string, status: ReservationStatus) => void;
};

export default function ReservationList({
  reservations,
  onDelete,
  onEdit,
  onChangeStatus,
}: ReservationListProps) {
  return (
    <div>
      {reservations.length === 0 ? (
        <p>予約がありません。</p>
      ) : (
        <ul>
          {reservations.map((item) => (
            <li key={item.id}>
              <ReservationItem
                reservation={item}
                onDelete={onDelete}
                onEdit={onEdit}
                onChangeStatus={onChangeStatus}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
