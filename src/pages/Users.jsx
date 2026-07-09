import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import PageContainer from "../components/PageContainer";
import { useDashboard } from "../context/DashboardContext";

export default function Users() {
  const { users, loading, error } = useDashboard();

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <PageContainer title="Users">

      <div className="overflow-x-auto">

        <table className="min-w-full bg-white rounded-xl shadow">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="py-3 px-4">Name</th>

              <th className="py-3 px-4">Email</th>

              <th className="py-3 px-4">Phone</th>

              <th className="py-3 px-4">Company</th>

            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr
                key={user.id}
                className="border-b hover:bg-gray-100"
              >

                <td className="py-3 px-4">
                  {user.name}
                </td>

                <td className="py-3 px-4">
                  {user.email}
                </td>

                <td className="py-3 px-4">
                  {user.phone}
                </td>

                <td className="py-3 px-4">
                  {user.company.name}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </PageContainer>
  );
}