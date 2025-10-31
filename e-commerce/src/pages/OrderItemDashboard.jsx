import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function OrderItemDashboard() {
  // Dummy order item data
  const [orderItems, setOrderItems] = useState([
    {
      id: 1,
      orderId: "ORD001",
      product: "Smartphone X10",
      quantity: 2,
      price: 1200,
    },
    {
      id: 2,
      orderId: "ORD002",
      product: "Wireless Headphones",
      quantity: 1,
      price: 200,
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  // Fields for the add form
  const fields = [
    { label: "Order ID", name: "orderId", type: "text" },
    { label: "Product Name", name: "product", type: "text" },
    { label: "Quantity", name: "quantity", type: "number" },
    { label: "Price ($)", name: "price", type: "number" },
  ];

  // Handle adding new order item
  const handleAddOrderItem = (data) => {
    const newItem = {
      id: orderItems.length + 1,
      ...data,
    };
    setOrderItems([...orderItems, newItem]);
    setShowModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Order Item Dashboard</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add New Order Item
        </button>
      </div>

      {/* Order Items Table */}
      <DashboardCard title="All Order Items">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border">#</th>
              <th className="p-3 border">Order ID</th>
              <th className="p-3 border">Product</th>
              <th className="p-3 border">Quantity</th>
              <th className="p-3 border">Price ($)</th>
            </tr>
          </thead>
          <tbody>
            {orderItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="p-3 border">{item.id}</td>
                <td className="p-3 border">{item.orderId}</td>
                <td className="p-3 border">{item.product}</td>
                <td className="p-3 border">{item.quantity}</td>
                <td className="p-3 border">{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DashboardCard>

      {/* Modal Form */}
      {showModal && (
        <FormModal
          title="Add New Order Item"
          fields={fields}
          onSubmit={handleAddOrderItem}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
