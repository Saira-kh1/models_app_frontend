import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function CategoryDashboard() {
  // Dummy data for now
  const [categories, setCategories] = useState([
    { id: 1, name: "Electronics", description: "Smart devices, gadgets & more" },
    { id: 2, name: "Fashion", description: "Clothing, accessories & footwear" },
  ]);

  const [showModal, setShowModal] = useState(false);

  // Form fields for new category
  const fields = [
    { label: "Category Name", name: "name", type: "text" },
    { label: "Description", name: "description", type: "text" },
  ];

  // Handle adding a new category
  const handleAddCategory = (data) => {
    const newCategory = {
      id: categories.length + 1,
      ...data,
    };
    setCategories([...categories, newCategory]);
    setShowModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Category Dashboard</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add New Category
        </button>
      </div>

      {/* Category Table */}
      <DashboardCard title="All Categories">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border">#</th>
              <th className="p-3 border">Category Name</th>
              <th className="p-3 border">Description</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="p-3 border">{c.id}</td>
                <td className="p-3 border">{c.name}</td>
                <td className="p-3 border">{c.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DashboardCard>

      {/* Modal Form */}
      {showModal && (
        <FormModal
          title="Add New Category"
          fields={fields}
          onSubmit={handleAddCategory}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
