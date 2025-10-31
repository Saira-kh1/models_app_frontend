import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Home from "./pages/Home";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard"; // ✅ new import
import BillDashboard from "./pages/BillDashboard"; // ✅ new import
import AppointmentDashboard from "./pages/AppointmentDashboard"; // ✅ new
import HospitalDashboard from "./pages/HospitalDashboard"; // ✅ new import
import PrescriptionDashboard from "./pages/PrescriptionDashboard"; // ✅ n

function App() {
  return (
    <Router>
      <Routes>
        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* Dashboard layout wrapper */}
        <Route element={<DashboardLayout />}>
          <Route path="/doctors" element={<DoctorDashboard />} />
          <Route path="/patients" element={<PatientDashboard />} /> {/* ✅ new route */}
          <Route path="/bills" element={<BillDashboard />} /> {/* ✅ new route */}
          <Route path="/appointments" element={<AppointmentDashboard />} /> {/* ✅ new */}
                    <Route path="/hospitals" element={<HospitalDashboard />} /> {/* ✅ new */}
          <Route path="/prescriptions" element={<PrescriptionDashboard />} /> {/* ✅ new */}


        </Route>
      </Routes>
    </Router>
  );
}

export default App;
