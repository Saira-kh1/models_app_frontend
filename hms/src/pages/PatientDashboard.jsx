import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function PatientDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [patients, setPatients] = useState([
    { name: "Ali Raza", age: 35, gender: "Male", disease: "Fever", phone: "0312-9876543" },
  ]);

  const handleAddPatient = (newPatient) => {
    setPatients([...patients, newPatient]);
    setShowForm(false);
  };

  return (
    <div>
      {/* Header section */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Patients</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add New Patient
        </button>
      </div>

      {/* Display patient cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {patients.map((patient, i) => (
          <DashboardCard key={i} title={patient.name}>
            <p className="text-sm text-gray-600">Age: {patient.age}</p>
            <p className="text-sm text-gray-600">Gender: {patient.gender}</p>
            <p className="text-sm text-gray-600">Disease: {patient.disease}</p>
            <p className="text-sm text-gray-600">Phone: {patient.phone}</p>
          </DashboardCard>
        ))}
      </div>

      {/* Add patient modal */}
      {showForm && (
        <FormModal
          title="Add Patient"
          fields={[
            { label: "Name", name: "name", type: "text" },
            { label: "Age", name: "age", type: "number" },
            { label: "Gender", name: "gender", type: "text" },
            { label: "Disease", name: "disease", type: "text" },
            { label: "Phone", name: "phone", type: "text" },
          ]}
          onSubmit={handleAddPatient}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
