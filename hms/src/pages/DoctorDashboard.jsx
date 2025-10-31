import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function DoctorDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [doctors, setDoctors] = useState([
    { name: "Dr. Ahmed Khan", specialization: "Cardiology", phone: "0300-1234567" },
  ]);

  const handleAddDoctor = (newDoctor) => {
    setDoctors([...doctors, newDoctor]);
    setShowForm(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Doctors</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add New Doctor
        </button>
      </div>

      {/* Display doctors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doc, i) => (
          <DashboardCard key={i} title={doc.name}>
            <p className="text-sm text-gray-600">Specialization: {doc.specialization}</p>
            <p className="text-sm text-gray-600">Phone: {doc.phone}</p>
          </DashboardCard>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <FormModal
          title="Add Doctor"
          fields={[
            { label: "Name", name: "name", type: "text" },
            { label: "Specialization", name: "specialization", type: "text" },
            { label: "Phone", name: "phone", type: "text" },
          ]}
          onSubmit={handleAddDoctor}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

