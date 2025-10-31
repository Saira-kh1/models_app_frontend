export default function Navbar() {
  return (
    <div className="bg-blue-700 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🏥 Hospital Management</h1>
      <button className="bg-blue-500 px-3 py-1 rounded-md hover:bg-blue-600">Logout</button>
    </div>
  );
}

