import { describe, it, expect, test } from "vitest";
import validateReservationInput from "./validation";
import type { ServiceType } from "../types/reservation";

type TestCase = {
  name: string;
  date: string;
  time: string;
  service: ServiceType;
  expected: {
    name: string;
    date: string;
    time: string;
    service: string;
  };
};

describe("予約フォームのバリデーション", () => {
  it("予約者名が空欄ならエラーになる", () => {
    const result = validateReservationInput({
      name: "",
      date: "2026-12-01",
      time: "13:00",
      service: "カット",
    });
    expect(result.name).toBe("名前が空白または未入力です。");
  });
  it("正常な予約データならエラーにならない", () => {
    const result = validateReservationInput({
      name: "test",
      date: "2026-12-01",
      time: "13:00",
      service: "カット",
    });
    expect(result).toStrictEqual({
      date: "",
      name: "",
      service: "",
      time: "",
    });
  });
});

describe("年と日付のバリデーション", () => {
  const testCases: TestCase[] = [
    {
      name: "テスト太郎",
      date: "2026-02-30",
      time: "13:00",
      service: "カット",
      expected: {
        name: "",
        date: "予約日が未入力または設定に誤りがあります。",
        time: "",
        service: "",
      },
    },
    {
      name: "テスト太郎",
      date: "2026-13-01",
      time: "13:00",
      service: "カット",
      expected: {
        name: "",
        date: "予約日が未入力または設定に誤りがあります。",
        time: "",
        service: "",
      },
    },
    {
      name: "テスト太郎",
      date: "2026-2-01",
      time: "13:00",
      service: "カット",
      expected: {
        name: "",
        date: "予約日が未入力または設定に誤りがあります。",
        time: "",
        service: "",
      },
    },
    {
      name: "テスト太郎",
      date: "2028-02-29",
      time: "13:00",
      service: "カット",
      expected: {
        name: "",
        date: "",
        time: "",
        service: "",
      },
    },
    {
      name: "テスト太郎",
      date: "2026-00-15",
      time: "13:00",
      service: "カット",
      expected: {
        name: "",
        date: "予約日が未入力または設定に誤りがあります。",
        time: "",
        service: "",
      },
    },
    {
      name: "テスト太郎",
      date: "2026-12-00",
      time: "13:00",
      service: "カット",
      expected: {
        name: "",
        date: "予約日が未入力または設定に誤りがあります。",
        time: "",
        service: "",
      },
    },
    {
      name: "テスト太郎",
      date: "0000-01-01",
      time: "13:00",
      service: "カット",
      expected: {
        name: "",
        date: "予約日が未入力または設定に誤りがあります。",
        time: "",
        service: "",
      },
    },
  ];
  test.each(testCases)(
    `$date の値による成否判定`,
    ({ name, date, time, service, expected }: TestCase) => {
      expect(validateReservationInput({ name, date, time, service })).toEqual(
        expected,
      );
    },
  );
});

describe("時間のバリデーション", () => {
  const testCases: TestCase[] = [
    {
      name: "テスト太郎",
      date: "2026-02-01",
      time: "24:00",
      service: "カット",
      expected: {
        name: "",
        date: "",
        time: "予約時間が未入力または設定に誤りがあります。",
        service: "",
      },
    },
    {
      name: "テスト太郎",
      date: "2026-12-01",
      time: "13:60",
      service: "カット",
      expected: {
        name: "",
        date: "",
        time: "予約時間が未入力または設定に誤りがあります。",
        service: "",
      },
    },
    {
      name: "テスト太郎",
      date: "2026-02-01",
      time: "23:59",
      service: "カット",
      expected: {
        name: "",
        date: "",
        time: "",
        service: "",
      },
    },
  ];
  test.each(testCases)(
    `$time の値による成否判定`,
    ({ name, date, time, service, expected }: TestCase) => {
      expect(validateReservationInput({ name, date, time, service })).toEqual(
        expected,
      );
    },
  );
});
