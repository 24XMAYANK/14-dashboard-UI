import { NavLink } from "react-router-dom";
import { FaChartPie, FaBoxOpen, FaUsers } from "react-icons/fa";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-5 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-slate-700 hover:text-white"
    }`;

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen hidden md:block">
      <div className="text-center text-2xl font-bold py-6 border-b border-slate-700">
        Admin Dashboard
      </div>

      <nav className="p-4 space-y-2">
        <NavLink to="/dashboard/overview" className={linkClass}>
          <FaChartPie />
          <span>Overview</span>
        </NavLink>

        <NavLink to="/dashboard/products" className={linkClass}>
          <FaBoxOpen />
          <span>Products</span>
        </NavLink>

        <NavLink to="/dashboard/users" className={linkClass}>
          <FaUsers />
          <span>Users</span>
        </NavLink>
      </nav>
    </aside>
  );
}