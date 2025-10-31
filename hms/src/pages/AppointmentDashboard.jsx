import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function AppointmentDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [appointments, setAppointments] = useState([
    {
      doctorName: "Dr. Ahsan",
      patientName: "Ali Raza",
      date: "2025-10-31",
      time: "11:00 AM",
      status: "Confirmed",
    },
  ]);

  const handleAddAppointment = (newAppointment) => {
    setAppointments([...appointments, newAppointment]);
    setShowForm(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Appointments</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add New Appointment
        </button>
      </div>

      {/* Appointment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {appointments.map((appointment, i) => (
          <DashboardCard
            key={i}
            title={`${appointment.patientName} with ${appointment.doctorName}`}
          >
            <p className="text-sm text-gray-600">
              Date: {appointment.date} — Time: {appointment.time}
            </p>
            <p className="text-sm text-gray-600">
              Status: {appointment.status}
            </p>
          </DashboardCard>
        ))}
      </div>

      {/* Add Appointment Modal */}
      {showForm && (
        <FormModal
          title="Add Appointment"
          fields={[
            { label: "Doctor Name", name: "doctorName", type: "text" },
            { label: "Patient Name", name: "patientName", type: "text" },
            { label: "Date", name: "date", type: "date" },
            { label: "Time", name: "time", type: "time" },
            { label: "Status", name: "status", type: "text" },
          ]}
          onSubmit={handleAddAppointment}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
