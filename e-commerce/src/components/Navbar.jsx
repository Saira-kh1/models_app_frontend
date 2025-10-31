export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-800">E-Commerce Admin</h1>
      <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
        Logout
      </button>
    </nav>
  );
}

