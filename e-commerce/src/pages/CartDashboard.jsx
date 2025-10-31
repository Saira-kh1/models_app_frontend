import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function CartDashboard() {
  // Dummy cart data
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      user: "john@example.com",
      product: "Smartphone X10",
      quantity: 1,
      price: 600,
    },
    {
      id: 2,
      user: "emma@example.com",
      product: "Smartwatch Z2",
      quantity: 2,
      price: 300,
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  // Fields for the add form
  const fields = [
    { label: "User Email", name: "user", type: "email" },
    { label: "Product Name", name: "product", type: "text" },
    { label: "Quantity", name: "quantity", type: "number" },
    { label: "Price ($)", name: "price", type: "number" },
  ];

  // Handle adding new cart item
  const handleAddCartItem = (data) => {
    const newItem = {
      id: cartItems.length + 1,
      ...data,
    };
    setCartItems([...cartItems, newItem]);
    setShowModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Cart Dashboard</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add New Cart Item
        </button>
      </div>

      {/* Cart Table */}
      <DashboardCard title="All Cart Items">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border">#</th>
              <th className="p-3 border">User</th>
              <th className="p-3 border">Product</th>
              <th className="p-3 border">Quantity</th>
              <th className="p-3 border">Price ($)</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="p-3 border">{item.id}</td>
                <td className="p-3 border">{item.user}</td>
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
          title="Add New Cart Item"
          fields={fields}
          onSubmit={handleAddCartItem}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
