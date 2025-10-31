import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function ProductDashboard() {
  // Dummy product data (will later connect to backend)
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Smartphone X10",
      category: "Electronics",
      price: 1200,
      stock: 15,
    },
    {
      id: 2,
      name: "Wireless Headphones",
      category: "Accessories",
      price: 200,
      stock: 40,
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  // Form fields for adding new product
  const fields = [
    { label: "Product Name", name: "name", type: "text" },
    { label: "Category", name: "category", type: "text" },
    { label: "Price ($)", name: "price", type: "number" },
    { label: "Stock Quantity", name: "stock", type: "number" },
  ];

  // Add new product
  const handleAddProduct = (data) => {
    const newProduct = {
      id: products.length + 1,
      ...data,
    };
    setProducts([...products, newProduct]);
    setShowModal(false);
  };

  return (
    <div>
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Product Dashboard</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add New Product
        </button>
      </div>

      {/* Product Table */}
      <DashboardCard title="All Products">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border">#</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Price ($)</th>
              <th className="p-3 border">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="p-3 border">{p.id}</td>
                <td className="p-3 border">{p.name}</td>
                <td className="p-3 border">{p.category}</td>
                <td className="p-3 border">{p.price}</td>
                <td className="p-3 border">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DashboardCard>

      {/* Modal Form */}
      {showModal && (
        <FormModal
          title="Add New Product"
          fields={fields}
          onSubmit={handleAddProduct}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
