import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";

import DashboardCard from "../components/DashboardCard";
import PageContainer from "../components/PageContainer";
import { useDashboard } from "../context/DashboardContext";

const salesData = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 3000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 4500 },
  { month: "May", sales: 7000 },
  { month: "Jun", sales: 6000 },
];

const userGrowth = [
  { month: "Jan", users: 120 },
  { month: "Feb", users: 180 },
  { month: "Mar", users: 250 },
  { month: "Apr", users: 350 },
  { month: "May", users: 450 },
  { month: "Jun", users: 550 },
];

export default function Overview() {
  const { users, products } = useDashboard();

  return (
    <PageContainer title="Dashboard Overview">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <DashboardCard title="Total Users" value={users.length} />
        <DashboardCard title="Total Products" value={products.length} />
        <DashboardCard title="Total Orders" value="1,254" />
        <DashboardCard title="Revenue" value="$18,540" />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Sales Chart</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">User Growth</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </PageContainer>
  );
}