import { FaBell } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-white shadow-md h-16 px-6 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-slate-700">
        Admin Dashboard
      </h1>

      <div className="flex items-center gap-5">

        <FaBell
          className="text-2xl text-gray-600 cursor-pointer"
        />

        <div className="flex items-center gap-3">

          <img
            src="https://i.pravatar.cc/45"
            alt="Admin"
            className="rounded-full"
          />

          <div>
            <h3 className="font-semibold">
              Mayank
            </h3>

            <p className="text-sm text-gray-500">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}