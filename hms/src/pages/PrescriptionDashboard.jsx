import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function PrescriptionDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [prescriptions, setPrescriptions] = useState([
    {
      doctorName: "Dr. Ahsan",
      patientName: "Ali Raza",
      medicine: "Paracetamol 500mg",
      dosage: "Twice a day",
      date: "2025-10-31",
    },
  ]);

  const handleAddPrescription = (newPrescription) => {
    setPrescriptions([...prescriptions, newPrescription]);
    setShowForm(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Prescriptions</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add New Prescription
        </button>
      </div>

      {/* Prescription Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prescriptions.map((pres, i) => (
          <DashboardCard
            key={i}
            title={`Dr. ${pres.doctorName} → ${pres.patientName}`}
          >
            <p className="text-sm text-gray-600">💊 {pres.medicine}</p>
            <p className="text-sm text-gray-600">🕐 {pres.dosage}</p>
            <p className="text-sm text-gray-600">📅 {pres.date}</p>
          </DashboardCard>
        ))}
      </div>

      {/* Add Prescription Modal */}
      {showForm && (
        <FormModal
          title="Add Prescription"
          fields={[
            { label: "Doctor Name", name: "doctorName", type: "text" },
            { label: "Patient Name", name: "patientName", type: "text" },
            { label: "Medicine", name: "medicine", type: "text" },
            { label: "Dosage", name: "dosage", type: "text" },
            { label: "Date", name: "date", type: "date" },
          ]}
          onSubmit={handleAddPrescription}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
