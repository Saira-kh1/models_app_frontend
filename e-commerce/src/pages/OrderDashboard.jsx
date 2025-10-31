import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function OrderDashboard() {
  // Dummy order data
  const [orders, setOrders] = useState([
    {
      id: 1,
      user: "John Doe",
      totalAmount: 250,
      status: "Pending",
      date: "2025-10-25",
    },
    {
      id: 2,
      user: "Jane Admin",
      totalAmount: 1200,
      status: "Delivered",
      date: "2025-10-20",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  // Fields for new order form
  const fields = [
    { label: "User Name", name: "user", type: "text" },
    { label: "Total Amount ($)", name: "totalAmount", type: "number" },
    { label: "Status", name: "status", type: "text" },
    { label: "Date", name: "date", type: "date" },
  ];

  // Handle new order submission
  const handleAddOrder = (data) => {
    const newOrder = {
      id: orders.length + 1,
      ...data,
    };
    setOrders([...orders, newOrder]);
    setShowModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Order Dashboard</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add New Order
        </button>
      </div>

      {/* Orders Table */}
      <DashboardCard title="All Orders">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border">#</th>
              <th className="p-3 border">User</th>
              <th className="p-3 border">Total ($)</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-gray-50">
                <td className="p-3 border">{o.id}</td>
                <td className="p-3 border">{o.user}</td>
                <td className="p-3 border">{o.totalAmount}</td>
                <td className="p-3 border">{o.status}</td>
                <td className="p-3 border">{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DashboardCard>

      {/* Add Order Modal */}
      {showModal && (
        <FormModal
          title="Add New Order"
          fields={fields}
          onSubmit={handleAddOrder}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
