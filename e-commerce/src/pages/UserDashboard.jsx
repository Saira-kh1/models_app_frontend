import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function UserDashboard() {
  // Dummy users for now (later, we’ll fetch from backend)
  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", role: "customer" },
    { id: 2, name: "Jane Admin", email: "jane@admin.com", role: "admin" },
  ]);

  const [showModal, setShowModal] = useState(false);

  // Define form fields for adding a new user
  const fields = [
    { label: "Name", name: "name", type: "text" },
    { label: "Email", name: "email", type: "email" },
    { label: "Role", name: "role", type: "text" },
  ];

  // Add new user logic
  const handleAddUser = (data) => {
    const newUser = {
      id: users.length + 1,
      ...data,
    };
    setUsers([...users, newUser]);
    setShowModal(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">User Dashboard</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add New User
        </button>
      </div>

      {/* Dashboard Card */}
      <DashboardCard title="All Users">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border">#</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="p-3 border">{user.id}</td>
                <td className="p-3 border">{user.name}</td>
                <td className="p-3 border">{user.email}</td>
                <td className="p-3 border capitalize">{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DashboardCard>

      {/* Add User Modal */}
      {showModal && (
        <FormModal
          title="Add New User"
          fields={fields}
          onSubmit={handleAddUser}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
