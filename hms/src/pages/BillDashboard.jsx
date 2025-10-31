import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import FormModal from "../components/FormModal";

export default function BillDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [bills, setBills] = useState([
    {
      patientName: "Ali Raza",
      amount: 2000,
      status: "Paid",
      date: "2025-10-30",
    },
  ]);

  const handleAddBill = (newBill) => {
    setBills([...bills, newBill]);
    setShowForm(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Bills</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add New Bill
        </button>
      </div>

      {/* Bill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {bills.map((bill, i) => (
          <DashboardCard key={i} title={`Bill for ${bill.patientName}`}>
            <p className="text-sm text-gray-600">Amount: Rs {bill.amount}</p>
            <p className="text-sm text-gray-600">Status: {bill.status}</p>
            <p className="text-sm text-gray-600">Date: {bill.date}</p>
          </DashboardCard>
        ))}
      </div>

      {/* Add Bill Modal */}
      {showForm && (
        <FormModal
          title="Add Bill"
          fields={[
            { label: "Patient Name", name: "patientName", type: "text" },
            { label: "Amount", name: "amount", type: "number" },
            { label: "Status", name: "status", type: "text" },
            { label: "Date", name: "date", type: "date" },
          ]}
          onSubmit={handleAddBill}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
