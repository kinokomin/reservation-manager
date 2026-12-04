import ReservationManager from "./components/ReservationManager";

export default function Home() {
  return (
    <div className="">
      <h1 className="text-4xl font-bold text-blue-600">予約管理ページ</h1>
      <ReservationManager />
    </div>
  );
}
