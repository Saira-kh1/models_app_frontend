import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { name: "Doctors", path: "/doctors" },
    { name: "Patients", path: "/patients" },
    { name: "Bills", path: "/bills" },
    { name: "Appointments", path: "/appointments" },
    { name: "Hospitals", path: "/hospitals" },
    { name: "Prescriptions", path: "/prescriptions" },
  ];

  return (
    <div className="w-64 bg-blue-800 text-white h-screen p-5 flex flex-col">
      <h2 className="text-2xl font-bold mb-6 text-center">Dashboard</h2>
      {links.map((link) => (
        <NavLink
          key={link.name}
          to={link.path}
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg mb-2 transition ${
              isActive ? "bg-blue-600" : "hover:bg-blue-700"
            }`
          }
        >
          {link.name}
        </NavLink>
      ))}
    </div>
  );
}

