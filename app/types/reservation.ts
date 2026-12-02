export type Reservation = {
  id: string;
  name: string;
  date: DateString;
  time: TimeString;
  service: ServiceType;
  status: ReservationStatus;
  note?: string;
};

export type ReservationStatus = "受付中" | "確定" | "キャンセル";
export type DateString = `${number}-${number}-${number}`;
export type TimeString = `${number}:${number}`;
export type ServiceType = "カット" | "カラー" | "パーマ" | "トリートメント";
