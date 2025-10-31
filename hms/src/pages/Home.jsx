import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen justify-between">
      <nav className="bg-blue-700 text-white text-center p-4 text-2xl font-bold">
        Hospital Management System
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to HMS Dashboard</h1>
        <p className="text-gray-600 mb-6">Manage hospital operations efficiently.</p>
        <Link
          to="/doctors"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Go to Dashboard
        </Link>
      </div>

      <footer className="bg-gray-100 text-center py-3 text-sm text-gray-500">
        © 2025 Hospital Management System
      </footer>
    </div>
  );
}
