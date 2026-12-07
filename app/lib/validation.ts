import type { ServiceType } from "../types/reservation";
type ValidationTarget = {
  name: string;
  date: string;
  time: string;
  service: ServiceType | "";
};

type ValidationResult = {
  name: string;
  date: string;
  time: string;
  service: string;
};

export default function validateReservationInput(
  target: ValidationTarget,
): ValidationResult {
  function isValidDateString(trimmedDate: string): boolean {
    function getLastDay(year: number, month: number): number {
      return new Date(year, month, 0).getDate();
    }
    const result = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmedDate);
    if (result) {
      const year: number = Number(result[1]);
      const month: number = Number(result[2]);
      const date: number = Number(result[3]);
      const lastDay = getLastDay(year, month);
      if (year < 1) return false;
      if (month < 1 || month > 12) return false;
      if (date < 1 || date > lastDay) return false;
      return true;
    } else {
      return false;
    }
  }
  function isValidTimeString(trimmedTime: string): boolean {
    const result = /^(\d{2}):(\d{2})$/.exec(trimmedTime);
    if (result) {
      const hour: number = Number(result[1]);
      const minute: number = Number(result[2]);
      if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return false;
      return true;
    } else {
      return false;
    }
  }

  const trimmedName = target.name.trim();
  const trimmedDate = target.date.trim();
  const trimmedTime = target.time.trim();

  const nameErrorMessage =
    trimmedName === "" ? "名前が空白または未入力です。" : "";
  const dateErrorMessage =
    trimmedDate === "" || !isValidDateString(trimmedDate)
      ? "予約日が未入力または設定に誤りがあります。"
      : "";
  const timeErrorMessage =
    trimmedTime === "" || !isValidTimeString(trimmedTime)
      ? "予約時間が未入力または設定に誤りがあります。"
      : "";
  const serviceErrorMessage = !(
    target.service === "カット" ||
    target.service === "カラー" ||
    target.service === "パーマ" ||
    target.service === "トリートメント"
  )
    ? "サービスが未選択または設定に誤りがあります。"
    : "";

  const validationResult: ValidationResult = {
    name: nameErrorMessage,
    date: dateErrorMessage,
    time: timeErrorMessage,
    service: serviceErrorMessage,
  };
  return validationResult;
}
