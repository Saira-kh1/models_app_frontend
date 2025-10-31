import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function HospitalDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [hospitals, setHospitals] = useState([
    {
      name: "City Hospital",
      address: "123 Main Street, Karachi",
      contact: "021-1234567",
      departments: 8,
    },
  ]);

  const handleAddHospital = (newHospital) => {
    setHospitals([...hospitals, newHospital]);
    setShowForm(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Hospitals</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add New Hospital
        </button>
      </div>

      {/* Hospital Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hospitals.map((hospital, i) => (
          <DashboardCard key={i} title={hospital.name}>
            <p className="text-sm text-gray-600">📍 {hospital.address}</p>
            <p className="text-sm text-gray-600">📞 {hospital.contact}</p>
            <p className="text-sm text-gray-600">
              🏥 Departments: {hospital.departments}
            </p>
          </DashboardCard>
        ))}
      </div>

      {/* Add Hospital Modal */}
      {showForm && (
        <FormModal
          title="Add Hospital"
          fields={[
            { label: "Hospital Name", name: "name", type: "text" },
            { label: "Address", name: "address", type: "text" },
            { label: "Contact", name: "contact", type: "text" },
            { label: "Departments", name: "departments", type: "number" },
          ]}
          onSubmit={handleAddHospital}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
